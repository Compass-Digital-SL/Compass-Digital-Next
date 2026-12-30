import Link from "next/link";
import { Container, Text } from "@/components/ui";
import { site } from "@/config/site";
import { footerNav, legalNav, talkToUs } from "@/config/navigation";
import { emailHref, phoneHref, whatsappHref } from "@/lib/contact/links";
import { trackAttrs } from "@/lib/analytics/events";
import { Logo } from "./Logo";
import s from "./shell.module.css";

// Captured once at build time. Reading the clock during render is disallowed
// under Next's Cache Components (it would make every page dynamic); the
// copyright year only needs to be the build year.
const year = new Date().getFullYear();

/**
 * Site footer (DESIGN.md ## Components: .site-footer / ## Navigation).
 * Server Component. Contact details and WhatsApp come from facts.md only
 * (via src/config/site.ts); every link column is from keywords.md /
 * DESIGN.md. This is also the no-JS navigation fallback for mobile.
 */
export function Footer() {
  return (
    <footer className={s.footer}>
      <Container>
        <div className={s.footerInner}>
          <div className={s.footerTop}>
            <div className={s.footerBrand}>
              <Link
                href="/"
                className={s.footerBrandLink}
                aria-label={`${site.name} — home`}
              >
                <Logo kind="wordmark" on="auto" />
              </Link>
              <Text variant="small" muted>
                Fast, modern websites and software for growing businesses. Based in
                Colombo, Sri Lanka, working worldwide.
              </Text>
              <ul className={s.legalList} aria-label="Social media">
                {site.social.map((item) => (
                  <li key={item.href}>
                    <a
                      className={s.footerLink}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {footerNav.map((col) => (
              <nav key={col.heading} className={s.footerCol} aria-label={col.heading}>
                <p className={s.footerHeading}>{col.heading}</p>
                <ul className={s.footerList}>
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link className={s.footerLink} href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <nav className={s.footerCol} aria-label="Get in touch">
              <p className={s.footerHeading}>Get in touch</p>
              <ul className={s.footerList}>
                <li>
                  <Link className={s.footerLink} href="/contact/">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className={s.footerLink} href={talkToUs.href} {...trackAttrs("free_call_click", "Footer")}>
                    {talkToUs.label}
                  </Link>
                </li>
                <li>
                  <a className={s.footerLink} href={phoneHref()} {...trackAttrs("call_click", "Footer")}>
                    {site.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    className={s.footerLink}
                    href={whatsappHref()}
                    {...trackAttrs("whatsapp_click", "Footer")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a className={s.footerLink} href={emailHref()} {...trackAttrs("email_click", "Footer")}>
                    {site.contact.email}
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className={s.footerBottom}>
            <Text variant="small" className={s.copyright}>
              © {year} {site.name}. All rights reserved.
            </Text>
            <ul className={s.legalList} aria-label="Legal">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link className={s.footerLink} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
