# Photo list — design preview

Since 152.4 round 1 (Harsha, 2026-12-15: "use sample images if needed for now. we can change them later") the preview uses free Unsplash photos as stand-ins. Each one shows a small "Sample photo" label on the page. Unsplash licence: free for commercial use, no attribution required (https://unsplash.com/license). All are swapped for our own photos before launch; none may ship on the live site without Harsha's OK.

Files: `design-preview/img/samples/`, WebP, resized to 1200 px (1800 px for the band), quality 60.

| File | Where it's used | What it shows | Source (Unsplash photo id) | Replace with |
| --- | --- | --- | --- | --- |
| market-stall.webp | Home, full-width band | Fruit and vegetable stall in a Sri Lankan market | images.unsplash.com/photo-1743636521862-1aed4d6067c0 | Our own photo of a client's shop or a Sri Lankan street business |
| shopfront-tuktuk.webp | Home picker (before a choice); Free first call, "Good to have ready" | Red tuk-tuk outside a small shop | images.unsplash.com/photo-1770732876780-67d772febf86 | Our own shopfront photo |
| website-cafe-laptop.webp | Home, Website design tile and picker | Laptop open on a café table | images.unsplash.com/photo-1783539577633-9a708553ca65 | A client's site on a laptop, or our own photo |
| seo-phone-typing.webp | Home picker (SEO) | Hand typing a search on a phone | images.unsplash.com/photo-1760349748488-bd2a7ef25ea0 | Our own photo |
| pos-cafe-counter.webp | Home, POS tile and picker | Customer paying at a café counter with a till screen | images.unsplash.com/photo-1778790508237-3c6cb00f152a | A POS we installed, in a client's shop |
| apps-phone-hand.webp | Home, Mobile apps tile and picker | Hand holding a smartphone | images.unsplash.com/photo-1592890288564-76628a30a657 | An app we built, on a phone |
| ecommerce-packing.webp | Home, Ecommerce tile and picker | Someone labelling a parcel | images.unsplash.com/photo-1786026632781-5d580ee117c6 | A client packing orders |
| software-paperwork.webp | Home, Custom software tile and picker | Two people going through paper forms | images.unsplash.com/photo-1775163024488-e88e4a71179f | Our own photo |
| team-with-client.webp | Website design page, "What you get" (was photo #1) | Two people going through a website on a laptop | images.unsplash.com/photo-1616587224026-668840f26916 | A Compass Digital team member with a business owner |
| call-person.webp | Free first call page, top (was photo #2) | Woman smiling on a phone call | images.unsplash.com/photo-1758876201450-cf77ab8b95bc | The person who takes the free call |
| example-cafe-food.webp | Example phone and laptop designs (café) | Breakfast bowls on a table | images.unsplash.com/photo-1721738777979-74656018fd1e | Keep as example art, or a sample site's own photo |
| example-hotel-sunset.webp | Example phone design (hotel) | Hotel on a headland at sunset | images.unsplash.com/photo-1743592323402-2a8392831f44 | Same |
| example-shop-bags.webp | Example phone design (shop) | Tote bags and souvenirs in a Sri Lankan shop | images.unsplash.com/photo-1786468539471-4f7d5ea87c15 | Same |

Still waiting on Harsha (not photos): screenshots of our sample landing pages for the Our work page (need name, industry and URL of each; Claude can take the screenshots), client quote (home), case studies, LKR prices (service page).

The example phone and laptop designs ("Your café", "Your hotel", "Your shop") are illustrations labelled "Example design, not a client site". They are not sample sites and not client work.

## Test screenshots of public websites (remove before launch)

Our work (`design-preview/work.html`) shows these to test the 3-at-a-time laptop layout until Harsha's sample-site list (name, industry, URL) arrives. Each card says "Test only. A public website, not our work". Captured 2026-12-15 with Playwright at 1440×900, above the fold only, saved as 1000×625 WebP in `design-preview/img/test-sites/`. **Remove all of them before launch** (before 152.5 at the latest).

| File | Site | URL |
| --- | --- | --- |
| python.webp | Python | https://www.python.org/ |
| gov-uk.webp | GOV.UK (additional cookies rejected before capture) | https://www.gov.uk/ |
| wikipedia.webp | Wikipedia | https://www.wikipedia.org/ |
| mozilla.webp | Mozilla | https://www.mozilla.org/ |
| nasa.webp | NASA | https://www.nasa.gov/ |
| openstreetmap.webp | OpenStreetMap | https://www.openstreetmap.org/ |
| nodejs.webp | Node.js | https://nodejs.org/ |
| rust.webp | Rust | https://www.rust-lang.org/ |
| debian.webp | Debian | https://www.debian.org/ |

The new Industries and Insights preview pages reuse the sample photos above (market-stall, pos-cafe-counter, example-hotel-sunset, ecommerce-packing, software-paperwork, apps-phone-hand, seo-phone-typing, website-cafe-laptop). No new photos were added for them.
