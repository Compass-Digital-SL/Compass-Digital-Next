# Editor guide — managing website content

This is for the team members who add and edit content on the Compass Digital
website: **insights (blog posts), our work (case studies and sample sites), and
testimonials.** You don't need to be technical. Everything happens in one editor
in your web browser.

If anything here is unclear, ask **Anjula** (see *Who to ask* at the bottom).

---

> ## ⚠️ The rules — read this first
>
> - **Only real facts, clients and numbers.** Never make up a client name, a
>   result ("sales up 40%"), a price or a quote. If you don't have the real
>   figure, leave it out.
> - **Testimonials need the client's permission.** You cannot publish a
>   testimonial until the **Permission confirmed** box is ticked — and only tick
>   it if the client has actually agreed to be quoted on the site. The client's
>   **name** and **business** are required.
> - **Write for Sri Lanka.** Where it reads naturally, put **"Sri Lanka"** in the
>   title and short summary (for example *"Website costs in Sri Lanka"*). Don't
>   force it into every line — one clear mention is enough.
> - **Keep images small.** Hero images must be **JPG, PNG or WebP** and **under
>   500 KB**, and every image needs a short **description (alt text)**. A bigger
>   image, or a missing description, will stop the page from publishing.

---

## 1. Signing in

1. Go to the editor address: **`https://compassdigital.space/keystatic`**
   (on the live site). Anjula will confirm the exact address.
2. Click **Sign in with GitHub** and approve.
3. You need a **GitHub account that has been given access to the website**. If
   you can't get in, ask Anjula to add you — there is no public sign-up.

Roles: **Anjula** is the admin; **Harsha** and **Themiya** are editors. Editors
can add and change all three content types.

Once you're in, you land on the **Dashboard**, which lists the three content
types and how many entries each has.

![The editor dashboard, listing Insights, Our work and Testimonials](img/01-dashboard.jpg)

---

## 2. Add or edit an insight (blog post)

1. On the left, click **Insights (blog)**, then **Add** (top right) for a new
   post — or click an existing post in the list to edit it.

   ![The list of insights; click one to edit, or Add for a new one](img/06-insights-list.jpg)

2. Fill in the fields on the right. The body of the article goes in the big area
   on the left ("Start writing…").

   ![The new-insight form](img/02-insight-create.jpg)

   - **Title** — the headline. The **Slug** (the web address) fills in
     automatically; leave it alone unless you're sure.
   - **Short summary (shown on Google)** — one or two plain sentences, up to 200
     characters. This is what people read in search results, so make it clear
     and include **"Sri Lanka"** where it fits.
   - **Category** — pick the closest one.
   - **Publish date** — the date to show on the post.
   - **Article body** — write your post in the large editor on the left. Use the
     toolbar for bold, headings and lists.

3. Add a picture — see **[Adding images](#4-adding-images-and-alt-text)** below.

4. **Draft vs. live:** every new entry starts as a **Draft** (the box is ticked),
   so it is *not* on the live site yet. See **[Drafts, preview and publishing]
   (#5-drafts-preview-and-going-live)**.

5. Click **Save** (or **Create** for a new entry) at the top right.

Editing an existing insight works the same way: open it, change what you need,
click **Save**.

---

## 3. Add or edit a case study (our work)

1. On the left, click **Our work**, then **Add** (or click an existing entry to
   edit it).

   ![The new case-study form](img/04-work-create.jpg)

2. Fill in the fields:
   - **Title**, **Short summary**, **Publish date**, **body** — same as an
     insight.
   - **Real client work (not a demo site)** — tick this only if it's genuine
     client work. Leave it unticked for a demo or showcase site.
   - **Client name** — only for real client work; leave empty for a demo.
   - **Industry / trade** — e.g. *Hospitality*, *Retail*.
   - **Services provided** — click **Add** to list each service.
   - **Live example URL** (optional) — the demo or the client's live site.
   - **Result** (optional) — **only a real, confirmed outcome.** If there's no
     real number to show, leave it empty. Never invent one.
3. Add a hero image (optional) with alt text, set the **Draft** tick as needed,
   and **Save**.

---

## 4. Adding images and alt text

![The Hero image and alt-text fields on the insight form](img/03-insight-image-draft.jpg)

1. Under **Hero image**, click **Choose file** and pick your picture.
2. The image must be **JPG, PNG or WebP** and **under 500 KB**. If it's too big,
   shrink it first (any phone photo editor or a free online image compressor
   will do) and choose it again.
3. Fill in **Hero image description (alt text)** — a few plain words describing
   what's in the picture, for people who can't see it (for example *"A café
   owner using a tablet POS at the counter"*). **This is required** before an
   entry that has an image can be published.
4. **Save.**

An entry can be published without an image, but if it *has* an image, that image
needs a description.

---

## 5. Drafts, preview and going live

**Draft** is the switch that controls whether something is on the live site.

- **Draft ticked** → the entry is hidden. It is not on the website, not in any
  list, and not shown to Google. New entries start as drafts.
- **To publish:** open the entry, **untick** *Draft — not shown on the live
  site*, and **Save**. A few minutes later it appears on the site.
- **To unpublish:** open the entry, **tick** Draft again, and **Save**. The page
  then stops showing on the live site (its address returns "not found").

### Previewing a draft before you publish

You can see exactly how a draft will look, at its real address, without putting
it live. Anjula sets this up and gives you a **preview link** that looks like:

```
https://compassdigital.space/api/preview?secret=THE-SECRET&path=/insights/your-slug
```

Open that link in your browser: you'll see the draft with a red **"Preview
mode"** bar across the top. Only your browser sees it — everyone else still sees
the live site. Click **Exit preview** when you're done. If preview isn't working,
ask Anjula to check the preview secret is set up.

### How long until a change is live

A change goes live once the website finishes rebuilding — **usually a few
minutes** after you save. There's no extra button to press; just wait and
refresh the page.

---

## 6. Add or edit a testimonial

1. On the left, click **Testimonials**, then **Add** (or open an existing one).

   ![The new-testimonial form, with the Permission confirmed tick](img/05-testimonial-create.jpg)

2. Fill in:
   - **Client's name** — required.
   - **Client's business** — required.
   - **Quote** — their words.
   - **Linked case study slug** (optional) — if there's a matching case study,
     e.g. `ceylonprive-travels`.
   - **Publish date**.
3. **Permission confirmed** — tick this **only if the client has agreed** to be
   quoted on the website. A testimonial **cannot be published** until this is
   ticked. If you don't have permission yet, leave it a Draft.
4. Untick **Draft** (once permission is confirmed) and **Save** to publish.

---

## 7. Something went wrong

**My change isn't showing on the live site.**
- Is the entry still a **Draft**? Open it and check the Draft tick is **off**,
  then Save.
- Has enough time passed? A change takes a few minutes to go live. Refresh the
  page after a few minutes.
- Still nothing after ~10 minutes → it may be a failed publish (below).

**"Publish failed" / a build error.**
- Usually it's the content, not you. The most common causes:
  - **Image too big or wrong type** — make it JPG/PNG/WebP under 500 KB and
    re-upload.
  - **Missing image description** — add alt text, or remove the image.
  - **Testimonial without permission** — tick *Permission confirmed* (only with
    the client's agreement), or keep it a Draft.
- Fix the entry and Save again. If it still fails, ask Anjula.

**The wrong image is showing, or it looks stretched/blurry.**
- Open the entry, choose the correct image, check the alt text, and Save.

**I can't sign in.**
- You need a GitHub account with access to the website. Ask Anjula to add you.

### Who to ask

For anything you're unsure about — access, a failed publish, whether a fact or
testimonial is OK to use — ask **Anjula**. When in doubt about a fact, a number
or a client's permission, **leave it out and ask** rather than guessing.
