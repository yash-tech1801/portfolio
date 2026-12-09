# YASH.

Next.js App Router portfolio for Yash Vardhan Trivedi. The homepage includes the introduction and sculpture, the editorial chapters, and the Developer Playground.

## Local development

Use Node.js 26 LTS and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

The CI workflow runs these checks after a lockfile-based install. CSS tokens, Tailwind theme mappings, and self-hosted Latin font declarations live in `src/app/globals.css`. The shared container constrains section width and manages fluid gutters.

## Motion

`RevealScope` loads GSAP and ScrollTrigger on the client and scopes optional decoration to its own subtree. Place `data-reveal="entry"` on an entry decoration or `data-reveal="scroll"` on a decoration that should reveal once as it enters the viewport. Put the marker on the element that owns the transform and keep the scope inside the page so it unmounts when leaving that route.

The reveal activates at 64rem and above with a fine, hover-capable primary pointer and no reduced-motion preference. The decorations render at full size in the static page. ScrollTrigger uses native scrolling and refreshes once the fonts settle. Reserve space for asynchronous media in later chapters and refresh after deliberate layout changes that shift trigger positions.

The hero uses the same desktop motion conditions for its entrance and scroll drift. Its sculpture starts with a self-hosted poster. The WebGL scene rotates while visible, hands control to the pointer on hover, and resumes on pointer exit. Hidden tabs, offscreen artwork, and open dialogs pause rendering. Visitors can also pause the rotation.

The About statement uses a scroll-linked tint from muted gray to off-white on the matte black canvas. The capability descriptions live in native disclosures. Desktop pointer and keyboard focus can also select them, and the associated illustrations crossfade in a fixed panel.

## Case studies

Project records live in `src/content/projects.ts`. The development server shows draft candidates with labeled screenshot placeholders. A production build includes only approved records and returns 404 for draft and unknown slugs.

An approved record supplies the problem, Yash’s role, the verified stack, and the case-study sections. Add local screenshots with descriptive alt text and include public source or live URLs when cleared for publication. The showcase and `/work/[slug]` use the same records.

## Journey

Experience records live in `src/content/experience.ts`. Local development previews the draft entries from Revision 2. Confirm the organization, scope, dates, and publishable project names before marking an entry approved. Production renders only approved entries. Place the approved public résumé at `public/resume/yash-vardhan-trivedi.pdf` to enable the Journey link.

## Manifesto

The six principles and their explanations live in `src/content/manifesto.ts`. Keep their approval flag off until Yash approves the copy for publication. The desktop illustrations follow pointer movement within a separate rail and respond to keyboard focus. Native disclosures expose the explanations on every layout.

## Developer Playground

The terminal runs predefined browser commands. The command palette opens from its button or with Control+K or Command+K outside text inputs. The skills filter includes technologies verified in this portfolio and adds projects from approved case-study records. Constellation stars drift while visible, with lines that follow them. Hover and keyboard focus steady the targets, and visitors can pause the drift.

Ask Yash AI is hidden by default. Verify the assistant with `OPENAI_API_KEY` and `AI_MODEL` configured on the server, then set `ENABLE_PORTFOLIO_ASSISTANT=true` and rebuild to show it. Use a Responses API model that supports strict structured outputs. The model selects approved portfolio facts, and the application constructs the answer and source links from those facts. The app keeps no message history on the server and asks OpenAI to omit response storage. The local limiter allows 12 provider requests per minute, 120 per UTC day, and three in flight per process. Use a shared quota before enabling the assistant across multiple production instances.

GitHub uses `yash-tech1801` by default. `GITHUB_USERNAME` overrides the account, and an optional `GITHUB_TOKEN` stays on the server. The repository snapshot is cached for 15 minutes per process and can serve its last successful result during an outage or rate limit.

The portfolio runs without provider configuration. Keep private configuration in an ignored environment file and use `.env.example` for the supported variable names. See [implementation status](docs/IMPLEMENTATION_STATUS.md) for phase gates and [reference analysis](docs/REFERENCE_ANALYSIS.md) for design context.

## Contact and sharing

Set `CONTACT_PUBLIC_EMAIL` only to an address approved for public display. The form opens an email draft until direct delivery is configured with a server-side Resend `CONTACT_API_KEY` and verified `CONTACT_FROM_EMAIL`. Direct delivery uses the public address unless you set a private `CONTACT_TO_EMAIL` override. The form uses plain-text delivery, retains fields on failure, and retries unchanged submissions with the same idempotency key. Its rate limit is shared within one app process.

Use `PUBLIC_LINKEDIN_URL` for an approved public LinkedIn profile. GitHub and résumé links reuse the portfolio’s existing configuration. Set `SITE_URL` to the verified HTTPS origin to emit canonical URLs, sitemap entries, and the social preview image. The site remains excluded from indexing until the release phase.
