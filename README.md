# Simamia Tech Solution

The company website, in Swahili. It presents our products and client work, and brings new projects in through WhatsApp.

## Products

Built and launched in this order:

| # | Product | For | What it does | Status |
|---|---|---|---|---|
| 1 | [Simamia App](https://simamia.co.tz) | Shop owners | Sales, stock, customer debts and daily profit, even offline | Live |
| 2 | [Simamia Chombo](https://chombo.simamia.co.tz) | Owners of motorcycles, bajaji and guta on contract | Who has paid, who is late and what is still owed | Launching soon |
| 3 | Simamia Nyumba | Owners of houses, rooms and shop frames | Who has paid rent, who is late and which contracts are ending | Planned |
| 4 | Simamia Skuli | Schools in Tanzania | School management | Planned |
| 5 | Simamia Vikoba | Local savings groups | Replaces the group's notebook with clear records | Planned |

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
| `app/` | Pages: home, `/founder`, `/simamia-app`, `/huduma/<slug>` |
| `home/components/` | Sections of the home page and the Simamia App story |
| `components/` | Shared parts: navbar, footer, scrolling, back-to-top button |
| `const/` | Text and data: products, services, client work, contacts, founder, SEO |
| `public/` | Images, logos and downloads |
| `brand/` | Source logos and the business card |
| `PRODUCT.md` | Audience, voice and brand rules |

To change the product order, edit `const/products.ts` and the matching list and sections in `home/components/Products.tsx`.
