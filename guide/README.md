# The Somewhere Nice field guide

A guest-facing travel guide for the hostel at 9 Cotton Avenue, Kokomlemle. It
covers Accra first, then the rest of Ghana, and it sorts everything by what a
guest says they are interested in and by how far it is from their bed.

One file, `public/index.html`. No build step, no framework, no dependencies.
Open it in a browser and it is exactly what goes live.

It stays one page on purpose. The offline promise below only holds because
everything arrives in a single load, so instead of splitting it up, the page is
folded down. The rule throughout: **a thing is a name, a sentence and three
facts until somebody asks for more.**

| Section | What is in it |
| --- | --- |
| **The question** | "Where should you go today?" and the ten interests as tiles. Days, budget and pace fold away behind a link, because most people never touch them. |
| **Places** | The eight we would send you to first, then a button for all 73. A card closed is a name, one sentence and `3 km away · half a morning · GH₵ 20 fares`. Tapping it gives the write-up, the transport block, the costs and the actions. |
| **Map** | Accra and Ghana, drawn from real coordinates. Tapping a pin fills the panel beside the map, or a sheet over it on a phone. It never moves the reader down the page. |
| **Routes** | The seven loops, day by day, each opening into a timeline of legs. |
| **Practical** | Three closed folds: when to come, cash and health, ground rules. |
| **My trip** | The basket, the tally and the shareable link. A bar slides up from the bottom the moment something is added, so the page never carries a section that is empty most of the time. |

Four menu items, no dropdown, no dot rail, no contact strip, no stat boxes.
Red appears in exactly one place: anything open around the clock.

## What it does that a printed sheet cannot

| Feature | Why it is there |
| --- | --- |
| **Interest tiles** | Ten interests, a trip length, a budget and a pace, scored in combination, so a surfer and a Pan-Africanist get different lists from the same page. Tapping a tile re-ranks everything underneath it. |
| **Two maps** | An Accra map and a Ghana map, drawn from real coordinates. The gold star is the hostel; the dashed rings are 2, 5, 10 and 20 km from the front gate, so "is this a walk or a bus?" is answered by looking. Both zoom and pan: buttons, scroll wheel, double-tap and pinch. Tapping a pin fills the panel beside the map, and on a phone that panel opens as a sheet over the map with a close button. It never moves the reader down the page. |
| **Distances that are computed** | Nothing says "about 30 minutes away". Every card carries a real great-circle distance from `HOME`, calculated in the browser. Move the hostel and every number moves with it. |
| **Getting there from *our gate*** | Every place has a transport line naming the station to walk to, what to shout at the mate, and the fare. This is the part guests actually ask reception for, and the part no other guide has. |
| **What's on today** | The strip under the masthead reads the device clock (Ghana keeps GMT year-round, so UTC *is* Accra time) and says something true for that hour and that day. From 2pm it also names what is actually on tonight, built from the `week` field on any venue whose programme changes by the day. |
| **Week strips** | Venues that run a different night on different days carry a row of day chips, with tonight lit in gold. Add one by giving a place a `week` array: `[{d:"Fri", w:"Karaoke"}]`. Day keys are `Sun`…`Sat`. |
| **My trip** | A basket saved in `localStorage`, with a cost tally covering **transport and entry fees only** (guests are sleeping in our beds, so neither a bed nor a meal is ever counted), said out loud above every list of amounts and inside every route, a currency box the guest fills in with the day's rate, a shareable link (the trip is encoded in the URL hash) and a print stylesheet. |
| **Seven routes** | The loops guests keep recommending to each other, day by day, with the hops and fares between them. The shortest is a single day in Accra, timed hour by hour. |
| **Nearby** | Licensed forex bureaux, four sets of bank machines from the ones at the Société Générale head office five minutes away out to the mall that always works, the walk-in clinic three streets away, the hospitals with real 24-hour emergency departments, and the pharmacy that never closes. Distances and walking times computed from the gate, and the map links search by name so they land on the right door even where a coordinate is approximate. An entry can set `note_only:true` to render as advice rather than a destination: no distance, no map link, and it sorts to the end of its group. Lives in the `NEARBY` array. |
| **Open all night** | Any hospital or chemist that runs 24 hours wears a red badge with a beating dot, a red heading and a red edge, so it is findable by scanning rather than reading. Set `open24:true` on a `NEARBY` entry. The beat stops under `prefers-reduced-motion`, and the badge prints as an outline rather than a block of red. |
| **Rate a place** | Five stars in any opened card. The rating is the guest's own: it lives in `localStorage` under `sn-rated`, shows on the closed card as *you gave it ★★★★*, and goes nowhere until they choose to send it. Arrow keys work, because the control is a real radio group. |
| **Suggest a place** | A short form under *Found somewhere good?*. Pressing send opens WhatsApp or the guest's mail app with the message already written; the page itself posts nothing. Reception reads it and decides whether the place goes in. |
| **Drivers we trust** | Name, car, the trips they like, what they will bend on, languages, how long they have been on the list, and typical prices. Call and WhatsApp, the WhatsApp message already written. A destination row built from the drivers' own routes filters them. Managed from the portal; the section hides itself when the list is empty. |
| **Ground rules** | Money, tro-tros, stations, taxis, paperwork, health, phones, safety, haggling, manners, food, packing and costs. Plus twelve words of Twi, Ga and Ewe. |

It works offline, and the page says so at the top and in the footer. Everything
the guide needs is inside the one page: Open Sans and Lora are embedded as
subset WOFF2 data URIs, and the seals and both icons are base64 data URIs. Once
it has loaded, nothing on it needs a connection except the links that leave the
page (Maps, WhatsApp, email and booking).

`public/sw.js` is a small service worker that keeps a copy of the page on the
guest's phone, so the guide also opens with no signal after the first visit.
Online, the page always comes from the network and the saved copy is refreshed;
offline, or when the network takes more than four seconds, the saved copy is
shown. It only handles the guide's own front page. The portal, the visit
counter and every other address go straight to the network.

The page sends one thing: a single visit count to our own domain (see the
portal section). A rating is written to the guest's own phone, and a suggestion
is handed to WhatsApp or their mail app as a prepared message for them to send.
That is deliberate. Guests read this on one bar of signal in a tro-tro, and on
hostel wi-fi that is doing its best.

## The design

Everything visual is taken from hostelaccra.com rather than invented.

| | |
| --- | --- |
| Ground | `#FAF6EC` cream and `#FFFFFF` white, alternating section by section |
| Ink | `#2E2A24` for reading, `#4A3418` (the seal's brown) for every heading |
| Accent | `#9A7B3F`, the gold the active menu item wears |
| Alarm | `#A32E22`, used for one thing only: open around the clock. Nothing else on the page is red, which is what makes it work |
| Dark band | `#201E1A`, the colour of the booking bar, used for the live strip, the transport blocks and the footer |
| Type | Open Sans for everything, light at display sizes; Lora for section titles, as on the Philosophy section |
| Buttons | Thin outlined rectangles with square corners, filling on hover |
| Header | One row: the seal and wordmark left, four links and **Book a bed** right, the section you are in underlined in gold |
| Rail | The dot column down the right, tracking the section you are in |

The wordmark is lowercase, always: **somewhere nice**.

Two consequences worth knowing. There is no dark mode, because the site has
none and a toggle the site does not have would break the match. And the
interests wear eight muted earth hues rather than the bright ones they used to,
because a kente palette fought the cream.

### The seal

The real artwork, embedded twice as a data URI: the colour seal
(`class="seal"`) in the masthead, and the white knockout (`class="seal-foot"`)
in the footer on the dark band. Both are `<img>` tags with explicit
`width="256" height="256"` so the layout does not jump before they decode. To
replace either, base64 the new file and swap the `src`; the sizing lives in
`.seal` and `.seal-foot` and does not need touching.

The tab icon is the **emblem alone**, cropped out of the same artwork: the
three hills and the water lines, without the wordmark. The full stamp is
illegible below about 48 pixels, and a browser tab renders a favicon at 16.
The home-screen icon (`apple-touch-icon`) is the whole seal, because there it
has the room. Both are PNG data URIs, so they cost no request either.

### What every amount means

**Transport and entry fees. Never a bed, never a meal, never shopping.** This
is stated above the routes, above the place list, inside each route, and under
the trip tally, because a guest who misreads it plans their money wrong. Place
cards spell out the split rather than printing one number: *GH₵ 100 entry +
GH₵ 40 transport*. `costTxt()` builds that string; `cost` is the entry fee and
`tr` is the fare, both in cedis.

## Editing the content

Everything a person would want to change lives in four arrays near the top of
the `<script>` block at the bottom of `public/index.html`. Nothing else needs
touching.

| Array | Holds | Notes |
| --- | --- | --- |
| `TAGS` | The ten interests | `k` is the key used in each place's `t`, `c` is the colour it wears in every strip |
| `PLACES` | Every place to go | See the field list below |
| `ROUTES` | The six itineraries | Each has `legs`, and each leg has a day, a name, a paragraph and a `hop` |
| `MONTHS` | The calendar table | Twelve entries: weather, verdict, what's on |
| `NEARBY` | Cash, chemists, hospitals | Grouped by `g` into the headings in `NEARBY_GROUPS`; `q` is the text the map link searches for |

### Adding a place

Copy an existing entry in `PLACES` and change it. The fields:

```js
{ id:"wli",                       // unique, lowercase, used in share links
  n:"Wli Waterfalls",             // name
  a:"Wli, near Hohoe",            // the area line above the name
  r:"volta",                      // region key, must exist in REGIONS
  lat:7.1200, lon:0.5920,         // real coordinates — the map and every
                                  // distance are computed from these
  t:["hike","wild"],              // interest keys; the first one sets the
                                  // pin colour, all of them make the strip
  d:1,                            // days it eats: 0.15 quick stop … 2.5 Mole
  cost:80,                        // foreigner entry in GHS, 0 if free
  tr:200,                         // rough return transport from the hostel
  star:3,                         // 3 unmissable, 2 strong, 1 if you have time
  when:"June–October for volume",
  why:"…",                        // the paragraph on the card
  how:"…",                        // station, fare, how long — from our gate
  tip:"…",                        // the thing only someone who works here knows
  dTxt:"an evening",              // optional, overrides the time-needed chip
  week:[{d:"Fri", w:"Karaoke"}] } // optional, a programme that changes by day
```

The place count in the hero (`72 places, checked`) is written by JavaScript
from `PLACES.length`, so it stays correct on its own.

### Changing where the hostel is

One line, at the top of the script:

```js
var HOME = { lat: 5.5722, lon: -0.2113, name: "Somewhere Nice, 9 Cotton Ave" };
```

Every distance, every "away" figure, the star on both maps and all four
distance rings are derived from it.

### The maps

The outlines are simplified polygons stored as coordinate arrays
(`GHANA_BORDER`, `ACCRA_COAST`, `VOLTA_LAKE`, the road corridors). The
projection is equirectangular, which is accurate enough at Ghana's latitude
that a circle drawn in degrees is still a circle on screen. Pin positions are
never adjusted for looks — if two pins overlap, it is because the places do.

To reframe a map, edit `VIEWS`:

```js
accra: { lon0:-0.42, lon1:0.06, lat0:5.44, lat1:5.72, w:1000, h:583, rings:[2,5,10,20] }
```

Keep `w / (lon1 - lon0)` equal to `h / (lat1 - lat0)` or the distance rings
will come out as ellipses.

## Checking prices before a season

The numbers were verified in August 2026 and the footer says so. Ghanaian
entry fees, bus fares and opening hours move; the guide is written so that
being roughly right is enough, but the ones worth re-checking each year are
the national monuments (Nkrumah Park, the castles, Kakum, Mole) and the coach
fares to Kumasi and Tamale. They are all in `PLACES` as `cost` and `tr`, and
in the `how` and `why` text.

## Publishing

The guide goes out as its own Cloudflare Worker, separate from the one that
publishes niceoperation.com, so a bad deploy of one cannot take the other down.
They share the zone and nothing else.

The address is declared in `wrangler.jsonc` rather than clicked into the
dashboard:

```jsonc
"routes": [
  { "pattern": "exploregh.niceoperation.com", "custom_domain": true }
]
```

That means `wrangler deploy` creates the DNS record and orders the certificate
itself, and the address lives in version control next to the thing it points
at. To move it, change that one line — and nothing else.

### Why this hostname works without any setup

A Workers custom domain needs Cloudflare to be running the zone's DNS; a CNAME
added at another registrar will not do. `niceoperation.com` already qualifies —
it is the zone `niceops-site` serves, with `niceoperation.com` and
`www.niceoperation.com` attached to it as custom domains.

The two Workers do not collide. Those are specific hostnames rather than a
wildcard route, so `exploregh.niceoperation.com` is free to claim.

One thing that comes with sharing a zone: this subdomain inherits
niceoperation.com's zone-level settings — SSL/TLS mode, WAF rules, and any
redirect or page rules. If a rule ever gets added that rewrites everything on
the zone to the apex or to `www`, it will catch this subdomain too. Worth
knowing when something mysterious happens later.

### Option A — one command, from a working copy

```bash
npx wrangler login
npx wrangler deploy --config guide/wrangler.jsonc
```

`wrangler login` opens a browser, so this has to be run somewhere with one.
That is the whole deploy: it uploads three files, creates
`exploregh.niceoperation.com`, and issues the certificate. Give DNS a couple of
minutes; if the subdomain is not resolving yet, check the workers.dev address
first to confirm the upload itself worked.

To see exactly what would be sent without sending it:

```bash
npx wrangler deploy --config guide/wrangler.jsonc --dry-run
```

### Option B — the dashboard, the way niceoperation.com is already set up

Workers & Pages → Create → connect this repository, then:

- Project name: `exploregh`
- Production branch: `main`, root directory `/`
- Build command: *(leave empty)*
- Deploy command: `npx wrangler deploy --config guide/wrangler.jsonc`

Cloudflare handles the credentials itself, so there are no secrets to manage.
The two warnings in the root `README.md` apply here too: the build command must
be empty, and the Cloudflare GitHub App has to have this repository in its
access list.

### Option C — push to deploy, from this repository's CI

`.github/workflows/deploy-guide.yml` publishes on any push to `main` that
touches `guide/`. It needs two repository secrets, under
Settings → Secrets and variables → Actions:

| Secret | Where it comes from |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | [API tokens](https://dash.cloudflare.com/profile/api-tokens) → Create token. Permissions: **Account → Workers Scripts → Edit**, **Zone → DNS → Edit**, **Zone → Workers Routes → Edit**. Scope it to this account and the `niceoperation.com` zone only. |
| `CLOUDFLARE_ACCOUNT_ID` | Right-hand column of the Cloudflare dashboard overview. |

Use a scoped token, never the Global API Key, and paste it straight into the
GitHub secrets form — not into chat, an issue, or a commit. Until both secrets
exist the job reports "not configured" and passes, so nothing goes red in the
meantime.

The workflow also refuses to publish a guide that has been truncated or that
has picked up a third-party request, which is the one regression that would
quietly break the offline promise without changing how the page looks.

### When a deploy fails

**`ENOENT: /opt/buildhome/repo/guide/wrangler.jsonc`** — Cloudflare checked out
a tree that does not contain `guide/`. The path in the message is correct; the
checkout is not. Look at which branch the failed build ran against, shown beside
it under **Recent builds**.

The cause, the first time this happened, was that the repository's default
branch on GitHub was still `claude/site-architecture-redesign-kgq8yv` — a
leftover working branch with no `guide/` in it. Cloudflare picks the default
branch when you connect a repository, so every build checked out a tree where
the guide had never existed, and merging to `main` could not help.

Two settings to check, in this order:

1. **Cloudflare → Settings → Build → Branch control → Production branch** must
   be `main`.
2. **GitHub → Settings → General → Default branch** should also be `main`, so
   the next integration does not inherit the same problem.

Then start a *new* build. **Retry deployment replays the original commit and
the original settings**, so it reproduces the old failure unchanged and makes
setting changes look like they did nothing.

Also make sure these two agree — either row works, a mix of both does not:

| Root directory | Deploy command |
| --- | --- |
| `/` | `npx wrangler deploy --config guide/wrangler.jsonc` |
| `guide` | `npx wrangler deploy` |

**A banner asking you to change `"name"` in `wrangler.jsonc`** — dismiss it.
Cloudflare is reading the repository-root `wrangler.jsonc`, which belongs to
`niceops-site`, and offering to rename it to match whichever project you happen
to be looking at. Accepting that, or merging the pull request it offers to open,
renames the Worker holding niceoperation.com's custom domains and takes the site
down. The root `README.md` explains why that name has to stay put.

The guide's own config is `guide/wrangler.jsonc`, and it is already named
correctly. The two files are unrelated and neither should be edited to satisfy
a prompt about the other.

### It does not need any of this

It is a single self-contained file. It can equally be dropped into
hostelaccra.com as a page, put in a subfolder, or emailed to a guest as an
attachment that still works with the plane's wi-fi off.

### Ratings that everybody can see

Guest ratings are currently private to the guest. Showing an average on each
card, the way a review site does, needs somewhere to keep them, which means a
Cloudflare Worker with a D1 database behind `exploregh`, a moderation queue,
and rate limiting on a public write endpoint pointed at the hostel's own
domain. All of that is buildable and none of it is built. Two things to weigh
before it is: the guide's whole claim is that a person who works here went and
looked, which a crowd average quietly replaces; and an open endpoint invites
the spam that an unattended one collects.

## The portal

`/admin` is a two-tab page served by the Worker and locked behind Cloudflare
Access: **Traffic**, and **Drivers**. Setting it up is `PORTAL-SETUP.md`.

The architecture is worth understanding before changing anything, because it
is what lets the guide keep its promises while becoming editable.

- `src/worker.js` sits in front of the static file. On the way out it swaps
  the live driver list into the page between two markers, so the guest still
  receives **one document with nothing to fetch**. Editable and offline-first
  at the same time, which a client-side fetch would have cost.
- No database, or an unreachable one, means the page ships exactly as it is
  and the drivers section hides itself. The portal is the only thing that
  stops working. That is deliberate: the guide outranks the portal.
- Counting is one beacon per visit to our own domain. No cookie, no
  identifier, no third party, batched and sent on the way out, and the whole
  thing wrapped so a failure is invisible. Only six kinds of event are
  accepted and keys are capped at 64 characters, because a public write
  endpoint that takes anything is a public endpoint for rubbish.
- Access signs every request it lets through, and the Worker verifies that
  signature itself rather than trusting the path. With nothing configured it
  **refuses everybody**, so a mistake in the Access rules cannot leave the
  portal open.
- A driver marked *do not print their number* has no number in the HTML at
  all, rather than one hidden by CSS.

## What is deliberately not here

No analytics, no cookie banner, no third-party anything, no affiliate links
and no paid placements. The footer says so out loud, which is the only reason
a guest has to believe the recommendations. Nothing is claimed that cannot be
checked, and everything that moves (prices, dates, timetables) is labelled as
a sense of scale rather than a quotation.
