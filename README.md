# Simamia Tech Solution

The company website, in Swahili. It presents our products and client work, and brings new projects in through WhatsApp.

## Products

Launched in this order. Kazi, Foleni and Fundi joined on 2026-12-29 (before: KaziLeo, QueueFlow and FundiTrust); their launch order is not decided. Jengo joined on 2027-01-02:

| # | Product | For | What it does | Status |
|---|---|---|---|---|
| 1 | [Simamia App](https://simamia.co.tz) | Shop owners | Sales, stock, customer debts and daily profit, even offline | Live |
| 2 | [Simamia Chombo](https://chombo.simamia.co.tz) | Owners of motorcycles, bajaji and guta on contract | Who has paid, who is late and what is still owed | Launching soon |
| 3 | Simamia Nyumba | Owners of houses, rooms and shop frames | Who has paid rent, who is late and which contracts are ending | Planned |
| 4 | Simamia Skuli | Schools in Tanzania | School management | Planned |
| 5 | Simamia Vikoba | Local savings groups | Replaces the group's notebook with clear records | Planned |
| 6 | Simamia Kazi | Day and shift workers, and their employers | Jobs with the pay shown first, attendance and payment records | Working MVP, no pilot yet |
| 7 | Simamia Foleni | Clinics, banks, colleges and offices | Queue numbers on the phone, and calling the next person | Working MVP, no pilot yet |
| 8 | Simamia Fundi | Customers and fundis | Verified fundis, and a price that changes only if the customer agrees | Working MVP, no pilot yet |
| 9 | Simamia Jengo | People building a house or other building | Where the money and materials went, with a second person confirming deliveries | Version 1, no pilot yet |

### Simamia Vikoba: what it is and is not

Many local groups run on a notebook (daftari) and are poorly managed as a result: pages get lost, sums are wrong, and members cannot check their own records.

- **It manages the records:** shares, loans, repayments, fines and the final share-out (mgao). Each member can see their own records.
- **It does not touch the money.** The group keeps its cash, bank or mobile money account as it does today. Simamia never holds, moves or lends it.

## Run the website

Needs Node.js and [Bun](https://bun.sh).

```bash
bun install
bun run dev     # http://localhost:3000
bun run lint
bun run build
```

Built with Next.js 16, React 19, Tailwind CSS 4, GSAP and Lenis.

## Where things are

| Path | Contents |
|---|---|
| `app/` | Pages: home, `/founder`, `/simamia-app`, `/simamia-<product>` (the other eight), `/huduma/<slug>` |
| `home/components/` | Sections of the home page and the Simamia App story |
| `components/` | Shared parts: navbar, footer, scrolling, back-to-top button |
| `components/demo/` | The clickable demo phones, one file per product. Sample data only |
| `const/` | Text and data: products, services, client work, contacts, founder, SEO |
| `public/` | Images, logos and downloads |
| `brand/` | Source logos and the business card |
| `PRODUCT.md` | Audience, voice and brand rules |

To change the product order, edit `const/products.ts` and the matching list and sections in `home/components/Products.tsx`.

To change a product page, edit its text in `const/productPages.ts` and its phone in `components/demo/`. The demos follow the wording and the money rules of the real apps, so change them when an app changes. Keep the line that says names and numbers are not real.
