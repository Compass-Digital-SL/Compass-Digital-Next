import Link from "next/link";
import { Container } from "@/components/ui";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";
import s from "./shell.module.css";

/**
 * Site header (DESIGN.md ## Components: .site-header) — a sticky bar that
 * follows the colour theme (light in Light, black in Dark; see shell.module.css
 * .header), carrying the wordmark and the primary navigation. Server Component;
 * the only client code is <SiteNav> (the mobile menu and current-page marker).
 */
export function Header() {
  return (
    <header className={s.header}>
      <Container>
        <div className={s.headerInner}>
          <Link href="/" className={s.brand} aria-label={`${site.name} — home`}>
            <Logo kind="wordmark" on="auto" />
          </Link>
          <SiteNav />
        </div>
      </Container>
    </header>
  );
}
