import { NextResponse } from "next/server";
import { findCapturedLeadByName } from "@/lib/leads/destinations/capture";

/**
 * Test-only read-back of a captured lead (COMDIGIT-158.4).
 *
 * The enquiry-journey e2e submits the real form and then GETs this route with
 * `?name=<the unique name it used>` to confirm the lead reached a destination
 * with the right source page and service. Looking up by name keeps the check
 * reliable while the suite runs fully parallel against one shared server.
 *
 * Gated on `LEADS_E2E`, which only the Playwright webServer sets (see
 * playwright.config.ts); production never sets it, so this route 404s
 * everywhere else and the capture store is never populated there.
 */
export async function GET(request: Request) {
  if (process.env.LEADS_E2E !== "1") {
    return new NextResponse("Not found", { status: 404 });
  }
  const name = new URL(request.url).searchParams.get("name") ?? "";
  return NextResponse.json({ lead: name ? findCapturedLeadByName(name) : null });
}
