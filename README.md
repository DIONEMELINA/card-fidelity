# Fidelity Card System: static UI

This is the HTML and CSS for all 15 screens in `Fidelity_Card_System_Screens.pdf`. There is no JavaScript, no build step and no dependency to install.

## Previewing

Open any `.html` file in a browser. The pages load their fonts and icons from `assets/`, so they also work offline and from `file://`.

To serve the folder locally, run one of these:

```
python3 -m http.server 8080
npx serve .
```

Then open `http://localhost:8080/index.html`.

The desktop screens were designed for a 1440 px wide viewport. The mobile screens were designed for a 390 px wide viewport; use the device toolbar in your browser's developer tools to view them at that size.

## Screens

| # | PDF page | File | Area |
|---|---|---|---|
| 1 | 9 | `index.html` | Members: sign in |
| 2 | 10 | `sign_up.html` | Members: create account (step 1) |
| 3 | 11 | `verify_email.html` | Members: verify email (step 2) |
| 4 | 12 | `awaiting_verification.html` | Members: admin review (step 3) |
| 5 | 13 | `secure_account.html` | Members: create PIN |
| 6 | 14 | `enter_pin.html` | Members: enter PIN at sign in |
| 7 | 4 | `member_dashboard.html` | Members: my card dashboard |
| 8 | 8 | `fidelity_staff_portal.html` | Staff: sign in |
| 9 | 1 | `officer_dashboard.html` | Staff: enrollment officer dashboard |
| 10 | 2 | `new_enrollment.html` | Staff: new enrollment, step 1 |
| 11 | 15 | `officer_dashboard_mobile.html` | Staff: officer dashboard (mobile) |
| 12 | 3 | `verify_card_mobile.html` | Staff: verify card scan result (mobile) |
| 13 | 5 | `admin_overview.html` | Admin: registry overview |
| 14 | 7 | `create_staff_account.html` | Admin: create staff account |
| 15 | 6 | `system_overview.html` | Documentation: system flow diagram |

The primary links between screens are wired up. For example, Create account goes to Verify email, and the staff sign-in form goes to the officer dashboard. Buttons and form fields do nothing, because the task covers only the static UI.

## Folder structure

```
card-fidelity/
├── *.html                      one file per screen
├── assets/
│   ├── css/
│   │   ├── tokens.css          design tokens: @font-face, colours, type scale, spacing, radii, shadows, gradients
│   │   ├── icons.css           icon set as CSS masks (.icon .icon--name)
│   │   ├── base.css            reset, page background, .visually-hidden
│   │   ├── components.css      shared components used on every screen
│   │   ├── layout.css          shared page header, hero and sheet, plus the auth layout
│   │   ├── console.css         dashboard layout: top navigation, stats, tile and card grids
│   │   ├── mobile.css          mobile app layout: header, sheet, bottom navigation, lists
│   │   └── pages/              styles used by one screen only
│   │       ├── enrollment.css
│   │       ├── staff-account.css
│   │       └── system-overview.css
│   ├── fonts/                  Inter 300–700 (woff2), with licence
│   └── icons/                  Fidelity brand mark (also used as the favicon), Lucide licence
└── docs/
    ├── COMPONENTS.md           component catalogue and markup patterns
    ├── VISUAL_TEST_REPORT.md   visual testing results for each screen
    └── visual-tests/           reference (left) and rendered (right) comparison images
```

Each page loads only the layers it needs, always in this order: `tokens → icons → base → components → layout → console | mobile → pages/*`.

## Conventions

- Class names follow BEM (`block__element--modifier`). Every block is named for the thing it represents (`portal-tile`, `record-card`, `pin-input`), not for how it looks.
- Every colour, type size, radius, shadow and gradient comes from a custom property in `tokens.css`.
- Icons are `<span class="icon icon--name" aria-hidden="true"></span>`. They take their colour from `currentColor` and their size from `--icon-size`.
- There is no JavaScript and there are no code comments.
