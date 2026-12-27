# Kerala One

A clean, bilingual (`മലയാളം` / `English`), button-driven directory connecting citizens and service-centre operators directly to **52 verified official Kerala and Indian government portals** and **9 essential helplines**—all in one place.

> **Independent directory:** Kerala One is not an official government website. It does not collect Aadhaar numbers, PAN numbers, OTPs, passwords, or uploaded documents; every application takes place directly on the official portal.

---

## Site Previews

### Home Category Portal
Button-driven landing screen featuring all 13 ordered service categories, live search, language switch, and quick shortcuts over a calming waterfall-and-forest frosted-glass backdrop.

![Kerala One home category portal preview](./src/assets/images/home_category_portal_1798346647890.jpg)

### Category Services List
Orderly sub-view with a **Back to Categories** button, local list filter, Kerala/India filter, CSV export, and verified HTTPS domain links for each service.

![Kerala One category services list preview](./src/assets/images/category_services_list.svg)

### Malayalam Language View
First-class `മലയാളം` interface powered by Noto Sans Malayalam typography with paired English labels and portal counts.

![Kerala One Malayalam language view preview](./src/assets/images/malayalam_language_view.svg)

*Note: Images above are visual interface previews depicting the live layout, color system, and verified portal directory.*

---

## Key Features

- **13 Category Buttons & Orderly Sub-Views:** Navigate from a clutter-free landing grid straight into grouped portal lists with quick category jumping.
- **52 Verified HTTPS Portals:** Covers essential Kerala and Central government services with expected domain display, required document notes, and login/OTP guidance.
- **Bilingual Support (`മലയാളം` / `English`):** Instant language switch saved locally in the browser across navigation, search, and cards.
- **Daily-Use Checklist (`01–13`):** Track progress through the recommended Akshaya/CSC-style order with browser-local saving and print-friendly output.
- **Essential Helplines (9):** Quick copy and one-tap call links for emergency (`112`, `108`, `101`), utility (`1912`, `1916`), safety (`1930`, `181`, `1098`), and CMO support (`155300`).
- **Safe External Links & Local Reports:** Prompts users to verify official domains before leaving the site and blocks accidental Aadhaar/PAN entry in local link reports.
- **Export & Responsive Design:** Export any filtered portal list or report log to CSV. Styled with frosted-glass surfaces (`backdrop-filter: blur(12px)`) over a responsive waterfall-and-forest backdrop.

---

## Service Categories (`01–13`)

| Order | Category | മലയാളം | Portals |
| :--- | :--- | :--- | ---: |
| `01` | Certificates & Local Body | സർട്ടിഫിക്കറ്റ് & തദ്ദേശം | 4 |
| `02` | Identity Documents | തിരിച്ചറിയൽ രേഖകൾ | 3 |
| `03` | Jobs & Exams | തൊഴിലും പരീക്ഷകളും | 4 |
| `04` | Ration & Food | റേഷൻ & ഭക്ഷ്യസുരക്ഷ | 2 |
| `05` | Land & Revenue | ഭൂമി & റവന്യൂ | 4 |
| `06` | Transport & Passport | ഗതാഗതം & പാസ്പോർട്ട് | 4 |
| `07` | Education & Docs | വിദ്യാഭ്യാസം & രേഖകൾ | 5 |
| `08` | Utilities & Payments | ബില്ലുകൾ & പേയ്‌മെന്റ് | 4 |
| `09` | Pension, PF & Labour | പെൻഷൻ, PF & തൊഴിൽ | 4 |
| `10` | Health & Welfare | ആരോഗ്യം & ക്ഷേമം | 4 |
| `11` | Business & Tax | ബിസിനസ് & നികുതി | 4 |
| `12` | Complaints & Legal | പരാതി & നിയമം | 6 |
| `13` | Agriculture & Travel | കൃഷി & യാത്ര | 4 |
| | **Total** | | **52** |

---

## Local Setup & Commands

**Tech stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons.

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Privacy & Safety

- All destination links are validated to use `https:` and open with `rel="noopener noreferrer"`.
- A domain confirmation prompt appears before navigating away (with an optional session skip toggle).
- Bookmarks, language preference, checklist progress, and link reports are stored strictly in `localStorage` inside your browser.
- Printing the checklist automatically hides decorative backgrounds and glass shadows for crisp black-on-white output.

---

## Blueprint Corrections Applied

- Added **Noto Sans Malayalam** font support to eliminate missing Malayalam glyph boxes (`□`).
- Unified mismatched category counts (`18 / 8 / 13`) into **13 ordered groups**.
- Flagged legacy *Sevana Civil Registration* as migrated to **K-SMART**.
- Adopted the independent name **Kerala One** to avoid implying official government ownership.
- Completed truncated URLs with verified HTTPS domains.
- Replaced clipped blueprint diagrams and orphan pages with concise, responsive views.
