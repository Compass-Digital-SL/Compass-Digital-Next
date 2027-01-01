# Backup and DNS cut-over plan (COMDIGIT-159.2)

How `compassdigital.space` moves to (or stays on) Vercel at launch, what to back
up first, and how to roll back. **This document changes nothing.** All DNS edits
and cPanel backups are done by Harsha; the build never touches DNS, the domain
registrar, or the old server.

- **Recorded:** 2026-12-31 (live DNS read below).
- **Registrar / DNS host:** Namecheap — nameservers `dns1.registrar-servers.com`,
  `dns2.registrar-servers.com` (Namecheap *BasicDNS*). DNS is edited in the
  Namecheap dashboard → Domain List → `compassdigital.space` → **Advanced DNS**.
- **Target host:** Vercel project `compass-digital-next`
  (team _infocompassdigital-1623's projects_, Hobby plan). See `docs/deploy.md`.

---

## ⚠ Read this first — the live DNS is not what the launch plan assumed

The plan was written expecting the old WordPress/cPanel site to still be live on
the domain, with email records to preserve and an apex A record pointing at the
cPanel server. **That is not the current state.** As of 2026-12-31 the live,
authoritative records are:

1. **The apex and `www` already point to Vercel** (see the table below). At the
   DNS-record level the cut-over to Vercel has, in effect, already happened.
2. **There are no email records at all** — no `MX`, no `SPF` (`TXT v=spf1…`), no
   `DKIM`, no `DMARC`. So there is nothing to "keep exactly as it is": there is
   no mailbox served on this domain right now.

Before launch day (159.3), **Harsha must confirm three things** — these are
blockers, not things Claude can resolve from the repo:

- **B-DNS-1 — Is the old cPanel/WordPress site already off the domain?** Since
  the apex already resolves to Vercel, visitors may already be hitting the new
  site (or a Vercel 404 if the domain isn't yet added in the Vercel project —
  see step 2 of the launch checklist). Confirm what `https://compassdigital.space`
  shows today and whether the old site was deliberately pointed away.
- **B-DNS-2 — Is `@compassdigital.space` email used anywhere?** With no `MX`
  record, mail to the domain is currently undeliverable. If the business sends or
  receives mail at this domain (e.g. via cPanel, Google Workspace, or another
  provider), those records are **missing** and must be restored before/at launch.
  If the business uses a different domain for email, note that and move on.
- **B-DNS-3 — Capture the OLD server IP now.** Rollback (below) needs the old
  cPanel server's IP, and it is **no longer in DNS** (the apex now shows Vercel).
  Harsha must read it from cPanel (**Home → General Information → Shared IP
  Address**, or the host's welcome email) and record it in the table below
  *before* any further DNS change, or rollback to the old site becomes impossible.

---

## 1. Current DNS — as recorded 2026-12-31 (do not change)

Read from the authoritative Namecheap nameservers and cross-checked via Google
Public DNS (8.8.8.8). `dig` was unavailable on this machine; captured with
Windows `Resolve-DnsName`.

| Record | Name | Type | Value | TTL | Points to |
|--------|------|------|-------|-----|-----------|
| Apex | `compassdigital.space` | `A` | `64.29.17.1` | 1800 | **Vercel** |
| Apex | `compassdigital.space` | `A` | `216.198.79.1` | 1800 | **Vercel** |
| Apex | `compassdigital.space` | `AAAA` | *(none)* | — | — |
| www | `www.compassdigital.space` | `CNAME` | `4952a6478c087323.vercel-dns-017.com` | 1800 | **Vercel** |
| NS | `compassdigital.space` | `NS` | `dns1.registrar-servers.com`, `dns2.registrar-servers.com` | 1800 | Namecheap |
| Mail | `compassdigital.space` | `MX` | **(none)** | — | — |
| SPF | `compassdigital.space` | `TXT` | **(none)** | — | — |
| DMARC | `_dmarc.compassdigital.space` | `TXT` | **(none)** | — | — |
| DKIM | common selectors¹ | `TXT`/`CNAME` | **(none found)** | — | — |
| crm | `crm.compassdigital.space` | — | **(does not exist)** | — | — |
| other subdomains² | `mail`, `ftp`, `cpanel`, `webmail`, `autodiscover` | — | **(none exist)** | — | — |
| CAA | `compassdigital.space` | `CAA` | *not verified³* | — | — |

¹ Checked selectors: `default`, `google`, `k1`, `selector1`, `selector2`,
  `dkim`, `mail`, `s1`, `s2`, `resend` — none returned a record. A custom DKIM
  selector, if one exists, would not show here; confirm in the DNS panel.
² These are the usual cPanel service hostnames; none resolve, consistent with
  the domain no longer being served by cPanel.
³ Windows `nslookup`/`Resolve-DnsName` on this machine can't query `CAA`.
  Harsha should confirm in the Namecheap Advanced DNS panel whether any `CAA`
  record exists (there is no reason to add one for Vercel).

> **The old cPanel server IP is not recorded here because it is no longer in
> DNS.** Fill it in (B-DNS-3) before launch:
>
> | Old apex A (cPanel server IP) | _________________ | _(Harsha to fill from cPanel)_ |
> |-------------------------------|-------------------|--------------------------------|

---

## 2. What changes, what must not change

Because the apex and `www` already resolve to Vercel, the record-level cut-over
is largely done. The plan below is written so it is correct whether the records
are already in place or still need setting.

### Records for Vercel (set / keep as Vercel instructs)

Add the domain in the Vercel project first (**Vercel → project
`compass-digital-next` → Settings → Domains → add `compassdigital.space` and
`www.compassdigital.space`**). Vercel then shows the exact records it wants.
Use the **values Vercel shows**, not guesses. The expected shape (and current
live state) is:

| Name | Type | Value | Status |
|------|------|-------|--------|
| `compassdigital.space` (apex) | `A` | the Vercel IP(s) Vercel shows — currently `216.198.79.1` + `64.29.17.1` | **already live** |
| `www.compassdigital.space` | `CNAME` | the Vercel DNS target Vercel shows — currently `…vercel-dns-017.com` | **already live** |

Pick one of apex/www as primary in Vercel; Vercel issues the redirect to the
other. Vercel also provisions the TLS certificate automatically once the domain
verifies — no cert record to add by hand.

### Records that must NOT change (email) — **currently none exist**

The instruction is to keep **all** email records exactly as they are. **There are
none today** (no `MX`, `SPF`, `DKIM`, `DMARC`). Two cases:

- **If the domain carries no real email** (confirmed under B-DNS-2): nothing to
  preserve. The only email records to add are the **Resend** ones for lead
  notifications — these are a *new, additive* set documented in
  [`email-dns.md`](./email-dns.md), added by Harsha when the Resend account
  exists (158.5 / launch). They do not conflict with the Vercel A/CNAME records.
- **If `@compassdigital.space` email is used somewhere** (B-DNS-2 = yes): its
  `MX`/`SPF`/`DKIM`/`DMARC` are **missing from live DNS** and must be restored
  from the provider's dashboard before launch. Changing the website's A/CNAME to
  Vercel does **not** affect email — `MX` is a separate record — so website and
  email are independent.

### Lower the TTL a day before (only if any record still needs changing)

The apex/`www` already point to Vercel, so for the website itself there is
nothing left to flip and no TTL concern. The current TTL is **1800 s (30 min)**,
already low. If any record (e.g. a restored `MX`, or a re-pointed apex) still has
to change on launch day:

1. ~24 h before, lower that record's TTL to **300 s (5 min)** in Namecheap.
2. Make the change on launch day; it propagates within ~5 min for most resolvers.
3. A day after, raise the TTL back to **1800–3600 s**.

### Search Console verification TXT

No Search Console `TXT` verification record exists yet. At launch, add the
`TXT` value Google Search Console provides (see
[`search-console.md`](./search-console.md)). It is a `TXT` on the apex and does
not conflict with any other record. (Google also accepts verification via a
DNS `TXT`, an HTML file, or the `google-site-verification` meta tag — the
project already supports the meta-tag route; DNS `TXT` is the most robust.)

---

## 3. Backup before launch (Harsha does this in cPanel; Claude never logs in)

Even though the apex already points to Vercel, keep a full backup of the old
WordPress/cPanel site so rollback and archival (section 4) are possible. Do this
**before** touching DNS again or cancelling the hosting:

1. **Full cPanel backup.** cPanel → **Files → Backup → Download a Full Account
   Backup** (or **Backup Wizard → Back Up → Full Backup**). Generates a
   `backup-*.tar.gz` with files, databases, email and DNS zone. Download it to a
   safe local/offline location. *(A full backup restores onto a cPanel host; it
   is not a one-click restore onto Vercel — it is your WordPress safety copy.)*
2. **Database export.** cPanel → **phpMyAdmin** → select the WordPress database →
   **Export → Quick → SQL → Go**. Keep the `.sql` alongside the full backup.
3. **Files export (belt-and-braces).** cPanel → **File Manager** →
   `public_html` → **Compress** → download the archive. Or **Backup Wizard →
   Home Directory**.
4. **Note down, from cPanel, before anything changes:**
   - the **Shared IP Address** (Home → General Information) → this is the old
     server IP for rollback (B-DNS-3);
   - the current DNS **zone file** (cPanel **Zone Editor**, if present) as a text
     record of every record the host was serving.
5. **Record** the backup filenames, sizes and date in `docs/launch/launch-log.md`
   at launch (159.3).

> Claude does not have and will not ask for cPanel credentials. These are
> owner-only steps.

---

## 4. Rollback plan

If the Vercel site has to be pulled after cut-over:

### Fastest — no DNS change (preferred)
If the problem is a bad deploy, **roll back inside Vercel** (Deployments →
pick the last good production deploy → *Instant Rollback*). No DNS change, live
in seconds. See `docs/deploy.md` → *How to roll back*. **Try this first** — most
"the site is broken" cases are a deploy issue, not a DNS issue.

### Full rollback to the old WordPress server (DNS change)
Only if Vercel itself is unusable and the old site must serve again:

1. In Namecheap Advanced DNS, point the apex back to the **old cPanel server IP**
   (B-DNS-3 — this is why it must be captured in advance):
   - `A` `@` → `<OLD_SERVER_IP>` (TTL 300)
   - `CNAME`/`A` `www` → the old host's `www` target (usually same server)
   - remove the Vercel `A`/`CNAME` for apex/`www`.
2. If email records were restored for the old host, leave them untouched.
3. Propagation is ~5 min at TTL 300 (raise TTL again once stable).
4. **Keep the WordPress site running privately for a month** so this rollback is
   possible and content can be referenced:
   - Do **not** cancel the cPanel hosting for ~30 days after launch.
   - Reach it without DNS via the host's temporary URL
     (`http://<OLD_SERVER_IP>/~<cpanel-user>/`) or a `hosts`-file entry, or via a
     throwaway subdomain (e.g. `old.compassdigital.space` → old IP) so Harsha can
     browse the old site while the public domain stays on Vercel.
   - After a clean month (confirmed in post-launch 159.4), Harsha decides whether
     to retire the cPanel account. Claude never cancels hosting.

---

## 5. `crm.compassdigital.space`

- **No `crm.compassdigital.space` record exists** in live DNS (checked
  2026-12-31).
- The CRM build was **dropped** — see `docs/PLAN-CHANGES.md` (2026-12-15): tasks
  160.1–160.7 are cancelled, enquiries go through the lead hand-off
  (`docs/leads/HANDOFF.md`) to the destination chosen in 161.1, and no CRM
  application is built. The old `docs/crm/DECISIONS.md` the step refers to was
  removed as part of that change and is not in the repo.
- **Action: none.** Do **not** create a `crm.` subdomain or DNS record — nothing
  uses it. If the old cPanel server ever had a `crm.compassdigital.space` (an
  old WordPress CRM plugin, say), it is retired along with the WordPress site in
  section 4; it needs no migration to Vercel.
- If a real CRM is adopted later, its subdomain and DNS are decided then, as a
  new piece of work, and added as a new lead-destination adapter + env var with
  no change to the forms or pages.

---

## Summary checklist for launch day (feeds 159.3)

- [ ] **B-DNS-1** confirmed — known what `compassdigital.space` serves today.
- [ ] **B-DNS-2** confirmed — whether `@compassdigital.space` email is in use.
- [ ] **B-DNS-3** done — old cPanel server IP recorded above.
- [ ] Full cPanel backup + DB export downloaded (section 3).
- [ ] Domain added in the Vercel project; A/CNAME match what Vercel shows.
- [ ] Email records: Resend set (`email-dns.md`) and/or real mailbox MX restored.
- [ ] Search Console TXT added (`search-console.md`).
- [ ] Rollback path confirmed (Vercel instant rollback + old IP on hand).
- [ ] Old WordPress kept reachable privately for ~1 month.
