# Homepage story: follow one sale

Status: approved and built, then changed by the user on 2026-12-23. The changes below win over the rest of this document:

- The zoom scene and GSAP stay on the homepage.
- All five products keep full chapters. There is no compact section.
- The story is its own page, `/simamia-app`, opened from the Simamia App chapter.

## Intent

The homepage shows finished products but not the work behind them. A new scroll story follows one real sale through Simamia App, from the seller's tap to the owner's report. Each scene shows one skill: mobile design, frontend, database, backend, queries and web design.

**Audience:** a business owner in Tanzania who may order a system. They are not technical and usually arrive on a phone.

**Success:** they finish the story believing "these people build things that work and keep my records safe", then message on WhatsApp.

## Goals

- Explain every scene in one plain Swahili sentence. The technical visual is proof, not required reading.
- Use real material only: real screens, and real code shortened for display.
- End the story with a WhatsApp button, then lead into the products.
- Keep products one tap away through the existing "Bidhaa zetu" link.

## Non-goals

- No live demo, no backend and no calls to Simamia servers.
- No change to the brand colours, fonts, founder page or client section.
- No English version.

## This fails if

- It reads like a CV or a list of technologies.
- An owner must understand code to follow it.
- Any number, screen or code is invented and presented as real.
- Scrolling stutters or feels trapped on a cheap Android phone.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. Follow one sale (chosen by the user)** | Memorable and covers every skill. Needs the most careful motion work. |
| B. From notebook to system | Explains how ordering works, but is a common agency story and gives code little space. |
| C. Press it yourself | Most playful, but visitors who do not tap miss the story. |

## Page order

1. Hero (kept; its line now ends at the left rail)
2. **Story (new, `#story`; replaces the zoom scene)**
3. Products: Simamia App and Simamia Chombo keep full chapters
4. **Planned products (new, compact): Skuli, Vikoba and Nyumba in one section, in that order**
5. Clients, Founder, Footer (kept)

On a large screen the story is about 5 screens long. It replaces about 2.3 screens of zoom, and the compact section saves about 2 more. The page grows by roughly half a screen to one screen.

## The sale

The TZS 3,600 sale: azam 1 x 600 and doffi 3 x 1,000, paid in cash. It appears in `public/screens/simamia-kikapu.webp` and again as the top row of `public/screens/simamia-historia.webp`. The five sales listed there add up to the TZS 10,800 shown for today.

## Scenes

Swahili copy is a draft for the user to correct. Source paths are relative to `/home/hkb/Documents/Simamia/simamia_app/`.

| # | Heading | Sentence | Visual | Skill label | Source |
|---|---|---|---|---|---|
| 1 | Muuzaji anabonyeza mara moja | Bidhaa mbili, TZS 3,600, taslimu. Kwake kazi imeisha. | Phone with the cart screen; "Hifadhi mauzo" is highlighted | Muundo wa programu ya simu | `simamia-kikapu.webp` |
| 2 | Kitufe kimoja, kazi nyingi | Kabla ya kuhifadhi, programu inakagua bei na stoo ili kosa lisipite. | Phone stays; a code panel opens from the button | Frontend | `saveSale` in `mobile/features/cart/hooks/useCartScreen.ts` |
| 3 | Inahifadhiwa hata bila intaneti | Mauzo yanaandikwa kwenye simu yenyewe. Yakikwama katikati, hakuna rekodi nusu nusu. | One `sales` row linked to two `sale_items` rows, plus the transaction excerpt | Database | `writeSale` in `mobile/db/sales.sqlite.ts`; tables in `mobile/seeds/tables.seeds.ts` |
| 4 | Mtandao ukirudi, inatumwa yenyewe | Rekodi zinakwenda kwenye seva kwa mafungu, na kila duka linaona rekodi zake tu. | The sale travels along the brand line from phone to server; `POST /api/sync` excerpt; status changes from 0 to 1 | Backend na API | `mobile/hooks/sync.ts`; `website/app/api/sync/route.ts` |
| 5 | Mwenye duka anaona mauzo ya leo | Mauzo matano, TZS 10,800. Hakuna kupiga hesabu kwenye daftari. | Phone changes to the history screen; the query excerpt sits beside it with its result | Queries | `getSalesSummary` in `mobile/db/sales.sqlite.ts` |
| 6 | Na kwenye skrini kubwa pia | Tovuti na mifumo ya kompyuta tunaijenga kwa uangalifu uleule. | Browser frame with a new large-screen capture of simamia.co.tz. The site already shows a phone, so none is added in front | Muundo wa tovuti | New capture, `public/screens/simamia-tovuti.webp` |

**Close:** heading "Unataka mfumo kama huu kwa biashara yako?", with a WhatsApp button "Tuambie kuhusu biashara yako". The link uses `WHATSAPP_HREF` with a prefilled Swahili message.

Scene 6 uses simamia.co.tz because Chombo and Higher Career already appear in their own sections below.

## Code excerpt rules

- At most 12 lines and about 44 characters a line, so nothing scrolls sideways on a phone.
- Shortened code keeps the real names and logic. Cuts are marked with `…`. A caption says "Kutoka kwenye msimbo wa Simamia App, umefupishwa."
- Never show server hosts, auth headers, keys, tokens, customer data, or how the fraud and permission checks work inside. Scene 2 may show the names of the price and stock checks being called.
- **Performance:** show what the code does (batches of up to 500 rows, an index that finds unsent sales). Show no timing unless it is measured on a real phone and the caption says which one.

## Layout and motion

**Large screens (at least 1024 px wide and 680 px high, the existing chapter rule):** text scrolls on the left and a sticky stage stays on the right. The cart phone remains through scenes 1 to 4 while other visuals join it. The background is pale for scene 1, deep navy for 2 to 4, and pale again for 5 and 6. Each scene is about 70% of the screen height.

**Smaller screens:** no sticky stage. Each scene is its sentence followed by its visual, in normal scrolling.

**One set of markup:** each scene renders its text and visual once. On large screens the visuals share one grid cell and stick; on small screens they flow in order.

**How it moves:**
- An `IntersectionObserver` marks the active scene; CSS transitions do the rest. Scrolling is never locked.
- The travelling sale in scene 4 starts when its scene becomes active on large screens and follows scrolling on small ones. Without support it appears already delivered.
- Animate only transform, opacity, clip-path and background colour.

**Reduced motion or no JavaScript:** use the stacked layout at every size, with all content visible.

**Focal moment:** scene 3 to 4, when the saved row leaves the phone and follows the brand line to the server.

## Accessibility

- The section has an `h2`; each scene has an `h3`. Order in the page matches reading order.
- Code panels are real text in `figure` with a caption. Decorative copies are hidden from screen readers.
- Text contrast is at least 4.5:1 on both backgrounds, including code colours.

## Files

- **New:** `home/components/Story.tsx` (section and scenes), a small client component for the active scene, `components/CodePanel.tsx`, `const/story.ts` (copy and excerpts), `home/components/Planned.tsx`, `public/screens/simamia-tovuti.webp`, `PRODUCT.md` (short product facts for future design work).
- **Changed:** `app/page.tsx`, `app/globals.css`, `home/components/Hero.tsx`, `home/components/Products.tsx`, `components/Scroll.tsx`, `const/contact.ts`.
- **Removed:** `home/components/Zoom.tsx`, `const/layout.ts`, and the `gsap` package. Only the zoom scene needs GSAP; Lenis can run on its own.
- `Products.tsx`, `Scroll.tsx`, `globals.css` and `const/products.ts` hold uncommitted work. Build on it and do not revert it.
- In the Simamia App chapter, the cart screenshot is replaced by the reports screenshot, so the cart is not shown a third time.

Read the guides in `node_modules/next/dist/docs/` before writing Next.js code, as `AGENTS.md` requires. Add no new dependency.

## Checks

- `bun run lint` and `bun run build` pass.
- Look at the page at 360x740, 768x1024, 1366x768 and 1440x900, plus reduced motion and JavaScript off.
- No sideways scrolling, no layout shift from the story, and the hero loads no slower than before.
- `/#products` from the home page and from `/founder` lands on the products.
- Every excerpt is compared with its source file, and checked for secrets.

## Left to the builder

Exact spacing, code colours, easing and scene timing, within the existing brand.
