# Figma Handoff For The CTI Platform

Direct creation inside a live Figma workspace is not available from this environment, but the project now includes Figma-ready SVG mockups that can be imported as editable vector assets. The intended style is a cyber command-center interface rather than a standard business dashboard, so keep the visual language sharp, high-contrast, and signal-driven.

## Included Screens

- `docs/mockups/cti-dashboard-mockup.svg`
- `docs/mockups/cti-investigation-mockup.svg`
- `docs/mockups/cti-reporting-mockup.svg`

## How To Import Into Figma

1. Open Figma and create a new design file.
2. Use `File -> Place image` or drag each SVG file into the canvas.
3. Convert each imported mockup into its own frame.
4. Detach or ungroup layers only where you want to customize text, spacing, or colors.
5. Rebuild shared pieces such as stat cards, threat rows, filters, and severity chips as reusable Figma components.

## Suggested Figma Frames

- `Desktop / Dashboard / 1440 x 1024`
- `Desktop / Investigation / 1440 x 1024`
- `Desktop / Reporting / 1440 x 1024`
- `Mobile / Dashboard / 390 x 844` as a later responsive extension

## Design Tokens

### Color Palette

- `Night Void`: `#04070d`
- `Deep Panel`: `#0b1220`
- `Signal Cyan`: `#12e6ff`
- `Signal Cyan Light`: `#76f8ff`
- `Terminal Green`: `#8bff88`
- `Threat Orange`: `#f97316`
- `Critical Red`: `#ef4444`
- `Success Green`: `#34d399`

### Typography

- Headings: `Orbitron`
- Body: `Space Grotesk`
- Data labels: `JetBrains Mono`

### Spacing System

- Base spacing unit: `8px`
- Card radius: `24px` to `28px`
- Panel padding: `20px` to `24px`
- Gap between dashboard sections: `16px`

## Recommended Components

- Top navigation shell
- Command hero block
- Statistic card
- Priority signal panel
- Distribution chart row
- Alert card
- Threat feed row
- Status dropdown
- Tag chip
- Hunt package card
- Compliance insight panel
- Report section block
- Analyst terminal status panel

## Prototype Flow

1. Dashboard overview
2. Click alert or threat row
3. Investigation workspace
4. Generate or review report summary
5. Share findings with stakeholders

## Notes For Submission

- Use the SVG mockups as your base wireframes or high-fidelity references in the report.
- Preserve the command-center theme when refining the screens in Figma so the implementation and submission visuals stay aligned.
- Add your group names and logo treatment in Figma if required by your lecturer.
- If you want, the next step can be turning these handoff assets into a stricter component library and a mobile version.
