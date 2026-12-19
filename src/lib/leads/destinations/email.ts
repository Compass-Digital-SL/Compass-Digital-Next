import type { Lead, LeadDestination } from "../types";

/**
 * Team-notification email destination (COMDIGIT-158.1), one of the two chosen
 * in docs/admin/DECISIONS.md (Q4). Sends through Resend's HTTP API with `fetch`
 * — no npm dependency, so nothing is added to the runtime. Domain verification
 * and SPF/DKIM/DMARC are COMDIGIT-158.5; the key and addresses come from env.
 */
export type EmailConfig = {
  /** Resend API key (RESEND_API_KEY). */
  apiKey: string;
  /** Verified sender, e.g. "Compass Digital <leads@compassdigital.space>". */
  from: string;
  /** The team inbox the notification goes to. */
  to: string;
};

function body(lead: Lead): string {
  const lines = [
    `New enquiry from ${lead.pageUrl || "the website"}`,
    "",
    `Name:     ${lead.name}`,
    `Business: ${lead.business}`,
    `Phone:    ${lead.phone}`,
    `Email:    ${lead.email ?? "(not given)"}`,
    `Service:  ${lead.service}`,
    "",
    "Message:",
    lead.message,
    "",
    `Sent:     ${lead.submittedAt}`,
  ];
  return lines.join("\n");
}

export function createEmailDestination(config: EmailConfig): LeadDestination {
  return {
    name: "email",
    async send(lead) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: config.from,
            to: [config.to],
            subject: `New enquiry — ${lead.name} (${lead.business})`,
            text: body(lead),
            // Let the team reply straight to the enquirer when they gave email.
            ...(lead.email ? { reply_to: lead.email } : {}),
          }),
        });
        if (!res.ok) return { ok: false, error: `email_http_${res.status}` };
        return { ok: true };
      } catch {
        return { ok: false, error: "email_network_error" };
      }
    },
  };
}
