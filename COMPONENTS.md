# `@workspace/ui-components` — AI Agent Component & Pattern Index

> **Book-style index for AI agents and developers.**  
> Scan the **Quick Decision Index** below to pick the right component in seconds, then jump to the **Chapter** for exact props, defaults, and usage rules.

---

## Package Entry Points & Core Rules

| Import Path | What It Exports |
| --- | --- |
| `@workspace/ui-components` | All 83 UI components, `useToast`, `ThemeProvider`, `createAppTheme`, `defineProjectTheme`, `themePresets`, `lightTheme`, `darkTheme`, `tokens`, `UI_COMPONENTS_VERSION` |
| `@workspace/ui-components/icons` | 54 tree-shakeable MUI Rounded icon components (`AddIcon`, `DashboardIcon`, etc.) |
| `@workspace/ui-components/tokens` | `tokens`, `colorTokens`, `spacingTokens`, `typographyTokens`, `textVariantTokens` |

### Critical Rules for AI Agents

1. **Always wrap the root in `<ThemeProvider>`**: It configures the MUI theme (`ocean`, `emerald`, `sunset`, `violet`, `slate`, or custom `themeConfig`) and **automatically mounts `<ToastProvider>`** so `useToast()` works anywhere inside.
2. **Client-component boundary (`"use client"`)**: Every component in this package is a `"use client"` component. In Next.js App Router, import and render them inside client components (or wrap root providers in a `"use client"` shell).
3. **Minimal-prop API (no raw MUI pass-through)**: Components wrap `@mui/material` intentionally with curated props (`variant`, `tone`, `size`, `padding`, `error`, `helperText`). Only pass props documented in each component's interface — do **not** assume arbitrary MUI props like `sx`, `color`, or `slotProps` exist on wrapper components.
4. **Controlled & Uncontrolled Support**: Interactive inputs (`Input`, `Textarea`, `NumberInput`, `PasswordInput`, `DateInput`, `TimeInput`, `SearchInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagInput`, `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `Rating`, `FilterChips`, `SegmentedControl`, `Tabs`, `Sidebar`) accept either `value` + `onChange` (controlled) or `defaultValue` / `defaultChecked` / `defaultCollapsed` (uncontrolled).
5. **Typed `onChange` callbacks**: Form inputs emit clean domain values (`string`, `boolean`, `number`, `number | undefined`, `string[]`, `File[]`) rather than raw DOM `ChangeEvent` objects.

---

## Table of Contents

- [Quick Decision Index ("I need to...")](#quick-decision-index-i-need-to)
- [Chapter 1: Theme & Design Tokens](#chapter-1-theme--design-tokens)
- [Chapter 2: Typography & Content](#chapter-2-typography--content)
- [Chapter 3: Layout & Surfaces](#chapter-3-layout--surfaces)
- [Chapter 4: Navigation & App Shell](#chapter-4-navigation--app-shell)
- [Chapter 5: Actions, Menus & Toggles](#chapter-5-actions-menus--toggles)
- [Chapter 6: Form Inputs & Controls](#chapter-6-form-inputs--controls)
- [Chapter 7: Data Display & Media](#chapter-7-data-display--media)
- [Chapter 8: Feedback, Loading & Error States](#chapter-8-feedback-loading--error-states)
- [Chapter 9: Overlays & Floating UI](#chapter-9-overlays--floating-ui)
- [Chapter 10: Icons Reference](#chapter-10-icons-reference)
- [Composition Recipes](#composition-recipes)

---

## Quick Decision Index ("I need to...")

| Goal / UI Scenario | Use Component | Why / When NOT to Use Another |
| --- | --- | --- |
| Wrap app with palette, fonts, dark mode, & toasts | [`ThemeProvider`](#themeprovider) | Includes `ToastProvider`; only use `ToastProvider` standalone if overriding toast `position` or `maxToasts` without `ThemeProvider` |
| Build top bar with brand, links, & right actions | [`Navbar`](#navbar) | Use `Banner` above it for global announcements |
| Build collapsible left app navigation | [`Sidebar`](#sidebar) | Supports sections, nested `children`, badges, icons, & collapsed mode |
| Build multi-column site footer | [`Footer`](#footer) | Marketing or app-wide footer |
| Center page content to max width | [`Container`](#container) | Use inside `Section` for full-bleed background + centered inner width |
| Separate landing/page bands vertically | [`Section`](#section) | Full-width background (`default`, `subtle`, `paper`) & vertical rhythm |
| Responsive 1–4 column grid of cards/stats | [`Grid`](#grid) | Auto-collapses to 1 col on `xs`, 2 on `sm`, `columns` on `md` |
| Horizontal or vertical flex spacing | [`Stack`](#stack) | Token-aligned `gap`, `align`, `justify`, `wrap` |
| Card with title, eyebrow subtitle, description, & actions | [`Card`](#card) | Use `Surface` when you just need a padded/bordered/elevated box without card header slots |
| Low-level panel, callout box, or bordered container | [`Surface`](#surface) | Variants: `flat`, `outlined`, `elevated` |
| Group form fields with section heading & save button | [`FormSection`](#formsection) | Wraps `Surface` + header + divider + right-aligned `actions` |
| Display a page/section heading | [`Heading`](#heading) | Constrained to `display-lg`, `display-md`, `h1`–`h4` |
| Display body copy, labels, captions, overlines, inline code, or KPI numbers | [`Text`](#text) | Covers 16 semantic `variant` tokens including `code` and tabular `metric` |
| Show multi-line code snippet with Copy button | [`CodeBlock`](#codeblock) | Use `Text variant="code"` for inline snippets |
| Primary/secondary/destructive button | [`Button`](#button) | Variants: `primary`, `secondary`, `outlined`, `ghost`, `danger`; supports `loading` |
| Compact icon-only action button (accessible `aria-label`) | [`IconButton`](#iconbutton) | Requires `label` for accessibility |
| Click menu of actions (e.g. More `⋮` button) | [`DropdownMenu`](#dropdownmenu) | Use `Popover` for arbitrary custom content; `ProfileMenu` for user account menu |
| Display user avatar / stacked team avatars | [`Avatar`](#avatar) / [`AvatarGroup`](#avatargroup) | Automatic initials fallback when `src` is omitted |
| Account menu in header with avatar & status dot | [`ProfileMenu`](#profilemenu) | Pre-wired for name, email, role, online status, & menu items |
| Bell icon with unread count & notification list | [`NotificationMenu`](#notificationmenu) | Pre-wired header popover with "Mark all read" & "Clear" |
| 2–5 mutually exclusive inline view/mode tabs | [`SegmentedControl`](#segmentedcontrol) | Use `Tabs` when switching full content panels with an underline bar |
| Tabbed switcher with optional inline tab panels | [`Tabs`](#tabs) | Renders `activeItem.content` automatically if provided |
| Breadcrumb trail (`Home / Orders / #123`) | [`Breadcrumbs`](#breadcrumbs) | Last item renders as bold current text automatically |
| Page numbers (`< 1 2 3 >`) | [`Pagination`](#pagination) | Standalone page switcher (`DataTable` already has built-in pagination) |
| Multi-step wizard progress (`Step 1 → Step 2`) | [`Stepper`](#stepper) | Horizontal/vertical, `pills`/`dot` variants, `success`/`error`/`disabled` steps, & step content |
| Single-line text, email, URL input | [`Input`](#input) | Use specialized inputs for password, numbers, search, dates, times |
| Password field with show/hide eye toggle | [`PasswordInput`](#passwordinput) | Do not use `Input type="password"` when users need visibility toggle |
| Numeric input returning `number \| undefined` | [`NumberInput`](#numberinput) | Handles empty string → `undefined` cleanly |
| Multi-line text input | [`Textarea`](#textarea) | Configurable `rows` (default `4`) |
| Search box with magnifying glass & clear button | [`SearchInput`](#searchinput) | Fires `onSearch` on `Enter` and clear |
| Date or time picker | [`DatePicker`](#datepicker) / [`DateRangePicker`](#daterangepicker) / [`DateInput`](#dateinput) / [`TimeInput`](#timeinput) | Styled MUI calendar popovers (`DatePicker`, `DateRangePicker` with presets) or native HTML5 pickers |
| Global `Cmd+K` / `Ctrl+K` quick launcher | [`CommandPalette`](#commandpalette) | Keyboard-navigable search dialog for pages and actions |
| Single choice from short fixed list | [`Select`](#select) | Use `Autocomplete` for long searchable lists |
| Single choice with typeahead search | [`Autocomplete`](#autocomplete) | Searchable dropdown over `SelectOption[]` |
| Multiple choices from fixed dropdown list | [`MultiSelect`](#multiselect) | Displays selected items as chips inside the field |
| Inline clickable multi/single filter pills | [`FilterChips`](#filterchips) | Best for filter toolbars above lists/tables |
| Free-form user-entered tags (`Enter` / `,`) | [`TagInput`](#taginput) | Supports `maxTags` & Backspace removal |
| Immediate settings toggle vs form boolean checkbox | [`Switch`](#switch) vs [`Checkbox`](#checkbox) | `Switch` for instant toggles; `Checkbox` for forms/agreements |
| Single choice with visible radio list & descriptions | [`RadioGroup`](#radiogroup) | Supports `row` or `column` layout & per-option `description` |
| Numeric range slider vs star rating | [`Slider`](#slider) / [`Rating`](#rating) | `Rating` supports `readOnly` for display |
| Drag/click file upload with removable file chips | [`FileUpload`](#fileupload) | Emits `File[]` via `onFilesChange` |
| Single/multi image upload with cropper (`react-image-crop`), compression & previewer | [`ImageUpload`](#imageupload) | Aspect presets, circular crop, zoom/rotate, auto compression, & lightbox |
| Full-featured table (search, sort, select, export, pagination) | [`DataTable`](#datatable) | Strongly typed generic `<T>`; includes empty/error/loading states |
| Weekly employee/worker attendance calendar grid & hour logger | [`AttendanceTracker`](#attendancetracker) | Week switcher + month calendar popover, status pills, bulk day mark, & summaries |
| Hierarchical expandable tree / org / folder view | [`TreeView`](#treeview) | Backed by MUI X `RichTreeView` with single/multi-select & checkboxes |
| KPI metric tile (e.g. Revenue `$42k`, `+12%`, optional sparkline/progress) | [`StatCard`](#statcard) | Supports `positive`, `negative`, `neutral` change tone, `icon`, `sparkline`, and `progress` |
| Inline trend sparkline (inside cards or tables) | [`Sparkline`](#sparkline) | Variants: `line`, `area`, `bar` with hover scrubbing |
| Vertical, horizontal, grouped, or stacked bar graph | [`BarChart`](#barchart) | Interactive tooltip & toggleable multi-series legend |
| Multi-series line or area trend graph with reference goal | [`LineChart`](#linechart) | Supports smooth/linear curves, stacked areas, and `referenceLine` |
| Proportional ring or pie breakdown chart | [`DonutChart`](#donutchart) | Supports `donut` (with center KPI) and `pie` variants |
| Circular or semi-circular score / capacity gauge | [`RadialGauge`](#radialgauge) | Supports `semi` / `ring` variants & automatic threshold coloring |
| Segmented distribution bar + ranked metric rows | [`MetricBreakdown`](#metricbreakdown) | Ideal for channel share, storage usage, and funnel drop-off |
| 2D matrix density / activity heatmap | [`HeatmapChart`](#heatmapchart) | Day-of-week × hour matrices, cohorts, and correlation grids |
| Key-value summary block (order summary, profile info) | [`KeyValueList`](#keyvaluelist) | 1 or 2 columns inside an outlined `Paper` |
| Structured vertical rows (members, settings, feeds) | [`List`](#list) | Supports avatars, subtitles, right `meta`, and clickable rows |
| Chronological event log / order tracking | [`Timeline`](#timeline) | Colored status dots + connecting vertical line |
| Expandable FAQ / details sections | [`Accordion`](#accordion) | Single or `allowMultiple` expansion |
| Compact status label (`Active`, `Paid`, `Beta`) | [`Badge`](#badge) | Tones: `neutral`, `primary`, `success`, `warning`, `error`, `info` |
| Aspect-ratio image frame with optional caption | [`Image`](#image) | Ratios: `auto`, `16/9`, `4/3`, `1/1` |
| Static inline alert / full-width top bar / ephemeral popup | [`Alert`](#alert) / [`Banner`](#banner) / [`useToast`](#toastprovider--usetoast) | Inline page message → `Alert`; site-wide top bar → `Banner`; transient feedback → `useToast()` |
| Progress bar / spinner / content skeleton / blocking overlay | [`Progress`](#progress) / [`Spinner`](#spinner) / [`Skeleton`](#skeleton) / [`LoadingOverlay`](#loadingoverlay) | Prefer `Skeleton` (`card`, `table`, `list`, `stats`, `profile`) for initial loads; `LoadingOverlay` for refetches |
| No data state / error state / React crash boundary | [`EmptyState`](#emptystate) / [`ErrorState`](#errorstate) / [`ErrorBoundary`](#errorboundary) | `ErrorState` has presets: `generic`, `network`, `server`, `not-found`, `forbidden` |
| Confirmation prompt vs custom dialog vs slide-over drawer | [`ConfirmDialog`](#confirmdialog) / [`Modal`](#modal) / [`Drawer`](#drawer) | Destructive/yes-no → `ConfirmDialog`; custom form/content → `Modal`; side panel → `Drawer` |
| Click floating panel vs hover hint | [`Popover`](#popover) / [`Tooltip`](#tooltip) | `Tooltip` wraps a single `ReactElement` child |

---

## Chapter 1: Theme & Design Tokens

### `ThemeProvider`
Root wrapper configuring the MUI theme, optional CSS baseline + full-height shell, and global `ToastProvider`.
- **Props**:
  - `children: ReactNode` (required)
  - `themeName?: "ocean" | "emerald" | "sunset" | "violet" | "slate"` (default `"ocean"`)
  - `themeConfig?: ProjectThemeConfig` — custom theme object created via `defineProjectTheme(...)` (overrides `themeName`)
  - `mode?: "light" | "dark"` (default `"light"`)
  - `surfaceStyle?: "default" | "neumorphic" | "glass" | "liquid-glass" | "clay"` (default `"default"` — switches all surfaces, cards, buttons, inputs, tabs, sliders, switches, dialogs, and popovers globally to Soft UI / Neumorphism, Frosted Glassmorphism, optical Liquid Glass, or 3D Claymorphism)
  - `enableCssBaseline?: boolean` (default `false`) — when `true`, renders `<CssBaseline />` and wraps `children` in a `minHeight: "100vh"` flex column container with `bgcolor: "background.default"`
- **Preset Summary (`themePresets`)**:
  - `ocean`: Blue (`#2563EB`) / Sky (`#0EA5E9`), `rounded` radius
  - `emerald`: Emerald (`#059669`) / Teal (`#0D9488`), `rounded` radius
  - `sunset`: Orange (`#EA580C`) / Rose (`#E11D48`), `pill` radius
  - `violet`: Violet (`#7C3AED`) / Pink (`#DB2777`), `rounded` radius
  - `slate`: Slate (`#0F172A`) / Slate-600 (`#475569`), `sharp` radius

### Theme Utilities & Tokens
- `defineProjectTheme(config: ProjectThemeConfig)`: Typed helper for custom project palettes (`name`, `colors` with `primary`, `secondary`, optional `*DarkMode`, `*Hover`, `*Contrast`, `background*`, `surface*`, plus `radius?: "sharp" | "rounded" | "pill"`, `surfaceStyle?: "default" | "neumorphic" | "glass" | "liquid-glass" | "clay"`, `fontFamily?`, and `typography?: { fontFamily?: string; textVariants?: Partial<Record<TextVariant, Partial<TextVariantSpec>>> }` to override design-system text variants such as `h1` per project).
- `createAppTheme(options?: { mode?: "light" | "dark"; themeName?: ThemePresetName; themeConfig?: ProjectThemeConfig; surfaceStyle?: "default" | "neumorphic" | "glass" | "liquid-glass" | "clay" })`: Builds an MUI `Theme` augmented with `theme.tokens`, `theme.projectTheme`, `theme.surfaceStyle`, `theme.neumorphic`, `theme.glass`, `theme.liquidGlass`, and `theme.clay`.
- `lightTheme`, `darkTheme`, `neumorphicLightTheme`, `neumorphicDarkTheme`, `glassLightTheme`, `glassDarkTheme`, `liquidGlassLightTheme`, `liquidGlassDarkTheme`, `clayLightTheme`, `clayDarkTheme`: Pre-built `ocean` light/dark `Theme` instances.
- `tokens` (also exported individually from `@workspace/ui-components/tokens`):
  - `colorTokens`: `brand`, `semantic` (`success`, `warning`, `error`, `info` + `*Bg` + `*Text` AA-compliant text-on-background pairs), `neutral` (`0`, `50`, `100`–`950`)
  - `spacingTokens`: `unit` (`8`), `scale` (`0`, `1`=`4px` … `12`=`48px`), `radii` (`none`, `sm`, `md`, `lg`, `pill`), `shadows` (`sm`, `md`, `lg`)
  - `typographyTokens`: `fontFamily` (`sans` Inter, `mono` JetBrains Mono), `fontSize` (`xs`–`5xl`), `fontWeight`, `lineHeight`
  - `textVariantTokens`: 16 variant specs (`display-lg` through `metric`)

---

## Chapter 2: Typography & Content

### `Heading`
Semantic heading constrained to display and heading variants.
- **Props**: `children: ReactNode`, `variant?: "display-lg" | "display-md" | "h1" | "h2" | "h3" | "h4"` (default `"h2"`), `tone?: "default" | "muted" | "primary"` (default `"default"`), `align?: "left" | "center" | "right"` (default `"left"`), `as?: "h1" | "h2" | "h3" | "h4"`
- **Use when**: Page titles (`h1`), hero titles (`display-lg`/`display-md`), major sections (`h2`/`h3`), card/group headings (`h4`).

### `Text`
Design-system typography primitive driven strictly by `textVariantTokens`.
- **Props**:
  - `children: ReactNode`
  - `variant?: "display-lg" | "display-md" | "h1" | "h2" | "h3" | "h4" | "lead" | "body-lg" | "body" | "body-sm" | "body-strong" | "label" | "caption" | "overline" | "code" | "metric"` (default `"body"`)
  - `tone?: "default" | "muted" | "primary" | "secondary" | "success" | "warning" | "error"` (default `"default"`)
  - `align?: "left" | "center" | "right"` (default `"left"`)
  - `truncate?: boolean` (default `false`) — single-line ellipsis (`noWrap`)
  - `as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "code"`
- **Notes**: `variant="code"` automatically adds monospace font, pill background, and padding; `variant="metric"` uses `tabular-nums` at `2rem` bold; `variant="overline"` renders uppercase eyebrow text.

### `Link`
Theme-styled hyperlink wrapper.
- **Props**: `href: string`, `children: ReactNode`, `external?: boolean` (default `false` — adds `target="_blank"` & `rel="noopener noreferrer"`), `underline?: "none" | "hover" | "always"` (default `"hover"`)
- **Use when**: Inline or standalone navigation links.

### `CodeBlock`
Multi-line formatted code block with optional header and Copy-to-clipboard button.
- **Props**: `code: string`, `language?: string`, `title?: string`, `showCopy?: boolean` (default `true`)
- **Use when**: Displaying API payloads, CLI commands, or multi-line code snippets. (Use `Text variant="code"` for inline tokens/IDs.)

### `Divider`
Horizontal section separator with optional centered caption label.
- **Props**: `label?: string`, `spacing?: "sm" | "md" | "lg"` (default `"md"`)
- **Use when**: Visually separating sections or form alternatives (e.g. `<Divider label="or continue with" />`).

---

## Chapter 3: Layout & Surfaces

### `Container`
Centered page-width layout wrapper (`MuiContainer`).
- **Props**: `children: ReactNode`, `maxWidth?: "sm" | "md" | "lg" | "xl"` (default `"lg"`), `padding?: "none" | "sm" | "md" | "lg"` (default `"md"` vertical padding)
- **Use when**: Constraining main page content width inside pages or `Section`s.

### `Section`
Full-width page band with consistent vertical spacing and background surface tone.
- **Props**: `id?: string`, `children: ReactNode`, `surface?: "default" | "subtle" | "paper"` (default `"default"`), `spacing?: "sm" | "md" | "lg"` (default `"md"`)
- **Use when**: Alternating background bands on landing pages or separating major vertical page regions.

### `Grid`
Responsive multi-column CSS grid layout.
- **Props**: `children: ReactNode`, `columns?: 1 | 2 | 3 | 4` (default `3`), `gap?: "sm" | "md" | "lg"` (default `"md"`)
- **Behavior**: Automatically renders 1 column on `xs`, up to 2 columns on `sm`, and `columns` on `md+`.
- **Use when**: Card grids, KPI `StatCard` rows, or multi-column form fields.

### `Stack`
Flex layout helper with token-aligned spacing and alignment props.
- **Props**: `children: ReactNode`, `direction?: "row" | "column"` (default `"column"`), `gap?: "xs" | "sm" | "md" | "lg" | "xl"` (default `"md"`), `align?: "start" | "center" | "end" | "stretch"` (default `"stretch"`), `justify?: "start" | "center" | "end" | "between"` (default `"start"`), `wrap?: boolean` (default `false`)
- **Use when**: Spacing buttons, stacking form fields, building header rows (`direction="row" justify="between" align="center"`).

### `Card`
Structured surface container with optional eyebrow `subtitle`, `title`, `description`, body `children`, and footer `actions`.
- **Props**: `title?: string`, `subtitle?: string` (rendered as uppercase primary overline), `description?: string`, `elevated?: boolean` (default `false`), `padding?: "sm" | "md" | "lg"` (default `"md"`), `actions?: ReactNode`, `children?: ReactNode`
- **Use when**: Content cards, feature blocks, or dashboard panels with a title and action row.

### `Surface`
Generic low-level themed container without Card's header/action slots.
- **Props**: `children: ReactNode`, `variant?: "flat" | "outlined" | "elevated"` (default `"outlined"`), `padding?: "none" | "sm" | "md" | "lg"` (default `"md"`), `radius?: "sm" | "md" | "lg"` (default `"md"`)
- **Use when**: Custom panels, sidebars, callout boxes, or wrappers where `Card`'s title/subtitle layout isn't wanted.

### `FormSection`
Structured settings/form wrapper built on `Surface` with title, description, vertically stacked field `children`, and a divided right-aligned footer `actions` bar.
- **Props**: `title?: string`, `description?: string`, `children: ReactNode`, `actions?: ReactNode`
- **Use when**: Grouping related form inputs on settings, profile, or creation pages.

---

## Chapter 4: Navigation & App Shell

### `Navbar`
Sticky or static top navigation bar (`AppBar` + `Toolbar` inside `Container`).
- **Props**: `brand: ReactNode`, `links?: NavbarLink[]` (`{ label, href, active? }`), `actions?: ReactNode`, `sticky?: boolean` (default `true`), `fullWidth?: boolean` (default `false`)
- **Use when**: Top-level application header. Pair with `ProfileMenu`, `NotificationMenu`, and `Button` inside `actions`. Note: `links` hide on `xs` and display on `sm+`.

### `Sidebar`
Feature-rich, collapsible left navigation rail with sections, badges, icons, and nested collapsible sub-menus.
- **Props**:
  - `sections: SidebarSection[]` (`{ title?, items: SidebarItem[] }` where `SidebarItem` has `label`, `href?`, `icon?: IconName | ReactNode`, `active?`, `badge?`, `badgeTone?: "primary" | "neutral" | "success" | "warning" | "error"`, `disabled?`, `onClick?`, `children?: SidebarSubItem[]`, `defaultOpen?: boolean`)
  - `variant?: "default" | "compact" | "floating" | "tinted"` (default `"default"`)
  - `activeVariant?: "soft" | "pill" | "bar" | "subtle"` (default `"soft"`)
  - `width?: "sm" | "md" | "lg"` (default `"md"` — 220/256/296px; 74px when collapsed)
  - `bordered?: boolean` (default `true`)
  - `collapsible?: boolean` (default `false`), `collapsed?: boolean`, `defaultCollapsed?: boolean`, `onCollapsedChange?: (collapsed: boolean) => void`
  - `header?: ReactNode`, `collapsedHeader?: ReactNode`, `footer?: ReactNode`
- **Use when**: Dashboard/admin left navigation.

### `Footer`
Multi-column page footer with brand block, link columns, and bottom copyright bar.
- **Props**: `brand?: ReactNode`, `description?: string`, `columns?: FooterColumn[]` (`{ title, links: { label, href }[] }`), `copyright?: string`, `fullWidth?: boolean` (default `false`)
- **Use when**: Marketing sites, docs, or full-page app shells.

### `Breadcrumbs`
Trail navigation where the final item (or items without `href`) renders as non-clickable text.
- **Props**: `items: BreadcrumbItem[]` (`{ label: string; href?: string }`)
- **Use when**: Hierarchical detail pages (e.g. `Dashboard > Orders > #1042`).

### `Tabs`
Horizontal tab bar with optional inline content panel rendering.
- **Props**: `items: TabItem[]` (`{ value: string; label: string; content?: ReactNode; disabled?: boolean }`), `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`
- **Use when**: Switching between distinct views/sections on a page. If `content` is omitted, use `value` + `onChange` to control external content.

### `Pagination`
Rounded page-number switcher (`1, 2, 3...`).
- **Props**: `page: number` (1-indexed), `totalPages: number`, `onChange: (page: number) => void`, `size?: "sm" | "md"` (default `"md"`)
- **Use when**: Paginating card grids, search results, or `List` views. (`DataTable` already includes its own `TablePagination`.)

### `Stepper`
Multi-step progress indicator for wizards, e-commerce product creation, onboarding, or checkout.
- **Props**:
  - `steps: StepItem[]` (`{ id?, label, description?, optional?, status?: "pending" | "active" | "completed" | "success" | "error" | "warning" | "disabled", errorMessage?, icon?, disabled?, completed?, content? }`)
  - `activeStep: number` (0-indexed), `orientation?: "horizontal" | "vertical"` (default `"horizontal"`), `variant?: "default" | "dot" | "pills"` (default `"default"`), `size?: "sm" | "md" | "lg"` (default `"md"`)
  - `alternativeLabel?: boolean`, `nonLinear?: boolean`, `disabled?: boolean`, `connectorVariant?: "solid" | "dashed"` (default `"solid"`), `showStepContent?: boolean` (default `true`), `onStepClick?: (index: number, step: StepItem) => void`, `sx?: SxProps<Theme>`
- **Use when**: Multi-stage flows needing horizontal/vertical layouts, per-step `success`/`error`/`warning`/`disabled` states, clickable navigation, or inline step panels.

### `ProfileMenu`
Header user pill button with avatar, live status dot, name/role, and dropdown menu.
- **Props**: `name: string`, `email?: string`, `role?: string`, `avatarSrc?: string`, `status?: "online" | "away" | "busy" | "offline"` (default `"online"`), `compact?: boolean` (default `false`), `items: ProfileMenuItem[]` (`{ label, description?, badge?, tone?: "default" | "danger", disabled?, dividerBefore?, onClick }`)
- **Use when**: Top-right account switcher / sign-out menu in `Navbar` or `Sidebar` footer.

### `NotificationMenu`
Header notification bell button with red unread badge counter and scrollable popover list.
- **Props**: `items: NotificationItem[]` (`{ id, title, message, timestamp, unread?, onClick? }`), `onMarkAllRead?: () => void`, `onClear?: () => void`, `emptyMessage?: string` (default `"You are all caught up."`)
- **Use when**: Top-right inbox/activity alerts in `Navbar`.

### `CommandPalette`
Keyboard-driven command launcher and quick search dialog (`Cmd+K` / `Ctrl+K`).
- **Props**: `items: CommandPaletteItem[]` (`{ id, label, description?, group?, icon?, shortcut?, keywords?, disabled?, onSelect }`), `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `enableHotkey?: boolean` (default `true`), `showTrigger?: boolean` (default `false`), `triggerLabel?: string`, `placeholder?: string`, `emptyMessage?: string`, `maxHeight?: number`
- **Use when**: Global workspace navigation, quick actions, and power-user search launchers.

---

## Chapter 5: Actions, Menus & Toggles

### `Button`
Minimal-prop action button.
- **Props**: `children: ReactNode`, `variant?: "primary" | "secondary" | "outlined" | "ghost" | "danger"` (default `"primary"`), `size?: "sm" | "md" | "lg"` (default `"md"`), `fullWidth?: boolean` (default `false`), `loading?: boolean` (default `false` — disables button & shows spinner), `disabled?: boolean` (default `false`), `type?: "button" | "submit" | "reset"` (default `"button"`), `onClick?: () => void`
- **Use when**: All standard clickable actions and form submissions (`type="submit"`).

### `IconButton`
Accessible icon-only button (`aria-label` enforced via required `label`).
- **Props**: `label: string` (required), `icon: ReactNode` (required), `variant?: "ghost" | "outlined" | "primary" | "danger"` (default `"ghost"`), `size?: "sm" | "md" | "lg"` (default `"md"`), `disabled?: boolean` (default `false`), `onClick?: () => void`
- **Use when**: Toolbar icon actions, close/edit/delete triggers, or `DropdownMenu` triggers. Wrap in `Tooltip` if a visible hover hint is desired.

### `DropdownMenu`
Click-triggered action menu anchored to any `trigger` element.
- **Props**: `trigger: ReactNode`, `items: DropdownMenuItem[]` (`{ label: string; onClick: () => void; tone?: "default" | "danger"; disabled?: boolean }`)
- **Use when**: Contextual row/card menus or toolbar action dropdowns.

### `SegmentedControl`
Exclusive segmented toggle button group.
- **Props**: `options: SegmentedOption[]` (`{ label: string; value: string; disabled?: boolean }`), `value?: string`, `defaultValue?: string` (defaults to first option), `size?: "sm" | "md"` (default `"md"`), `onChange?: (value: string) => void`
- **Use when**: Switching between 2–5 mutually exclusive modes/views inline (e.g., `Day | Week | Month`, `Grid | List`, `Monthly | Yearly`).

### `FilterChips`
Clickable pill group for single or multi-select filtering.
- **Props**: `options: FilterChipOption[]` (`{ label: string; value: string }`), `value?: string[]`, `defaultValue?: string[]` (default `[]`), `multiple?: boolean` (default `true`), `onChange?: (values: string[]) => void`
- **Use when**: Category/status filter bars above tables, catalogs, or search results.

---

## Chapter 6: Form Inputs & Controls

All text/select inputs default to `size="small"` and `fullWidth={true}` (where applicable), and render `error` text in red (`helperText` otherwise).

### `Input`
Single-line text input.
- **Props**: `label?: string`, `name?: string`, `type?: "text" | "email" | "password" | "number" | "search" | "url"` (default `"text"`), `placeholder?: string`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Standard text, email, or URL fields. Prefer `PasswordInput`, `NumberInput`, or `SearchInput` for those specialized types.

### `PasswordInput`
Password field with built-in show/hide visibility toggle button.
- **Props**: `label?: string` (default `"Password"`), `name?: string`, `placeholder?: string`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Login, signup, API secret, or password reset fields.

### `NumberInput`
Numeric input converting values cleanly to `number | undefined` (never `NaN` on empty input).
- **Props**: `label?: string`, `name?: string`, `placeholder?: string`, `value?: number`, `defaultValue?: number`, `min?: number`, `max?: number`, `step?: number` (default `1`), `onChange?: (value: number | undefined) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Prices, quantities, ages, limits, or numeric settings.

### `Textarea`
Multi-line text input.
- **Props**: `label?: string`, `name?: string`, `placeholder?: string`, `rows?: number` (default `4`), `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Descriptions, notes, bios, or multi-line messages.

### `SearchInput`
Search input with leading search icon and one-click clear button.
- **Props**: `placeholder?: string` (default `"Search..."`), `value?: string`, `defaultValue?: string` (default `""`), `onChange?: (value: string) => void`, `onSearch?: (value: string) => void` (fires on `Enter` and on clear), `disabled?: boolean`, `fullWidth?: boolean` (default `true`), `clearAriaLabel?: string` (default `"Clear search"`)
- **Use when**: Live filtering or search bars.

### `DateInput`
Native date picker using ISO `YYYY-MM-DD` strings.
- **Props**: `label?: string`, `name?: string`, `value?: string`, `defaultValue?: string`, `min?: string`, `max?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Birthdates, due dates, or date range start/end inputs.

### `DatePicker`
MUI X `DatePicker` (`@mui/x-date-pickers` + `dayjs`) wrapper emitting ISO `YYYY-MM-DD` strings.
- **Props**: `label?: string`, `name?: string`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `minDate?: string`, `maxDate?: string`, `disableFuture?: boolean`, `disablePast?: boolean`, `disabledDates?: string[]`, `clearable?: boolean` (default `true`), `format?: string` (default `"MMM D, YYYY"`), `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Consistent cross-browser single-date selection backed by MUI X Date Pickers.

### `DateRangePicker`
Dual-calendar MUI popover date-range picker with quick presets (`Today`, `Last 7 days`, `Last 30 days`, `This month`, `Last month`) and hover range preview.
- **Props**: `label?: string`, `name?: string`, `value?: DateRangeValue` (`{ start: string; end: string }`), `defaultValue?: DateRangeValue`, `onChange?: (range: DateRangeValue) => void`, `presets?: DateRangePreset[] | boolean` (default `true`), `placeholder?: string`, `minDate?: string`, `maxDate?: string`, `disableFuture?: boolean`, `weekStartsOn?: 0 | 1` (default `1`), `clearable?: boolean` (default `true`), `calendars?: 1 | 2` (default `2`), `locale?: string`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Filtering analytics charts (`BarChart`, `LineChart`), `DataTable`, or reporting periods.

### `TimeInput`
Native time picker using `HH:MM` strings.
- **Props**: `label?: string`, `name?: string`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `required?: boolean`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Scheduling hours or appointment times.

### `Select`
Single-value dropdown selector.
- **Props**: `label?: string`, `name?: string`, `options: SelectOption[]` (`{ label: string; value: string }`), `value?: string`, `defaultValue?: string` (default `""`), `placeholder?: string`, `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Choosing 1 option from ~4–15 known choices. Use `Autocomplete` for longer searchable lists.

### `Autocomplete`
Searchable single-select dropdown (`type to search`).
- **Props**: `label?: string`, `options: SelectOption[]`, `value?: string`, `defaultValue?: string` (default `""`), `placeholder?: string` (default `"Type to search..."`), `onChange?: (value: string) => void`, `error?: string`, `helperText?: string`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Country/user/category pickers with many options where typing to filter is helpful.

### `MultiSelect`
Multi-value dropdown displaying selected options as chips.
- **Props**: `label?: string`, `name?: string`, `options: SelectOption[]`, `value?: string[]`, `defaultValue?: string[]` (default `[]`), `placeholder?: string` (default `"Select options"`), `onChange?: (values: string[]) => void`, `error?: string`, `helperText?: string`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Assigning multiple predefined roles, categories, or permissions in a form. (Use `FilterChips` for inline filter pills; use `TagInput` for free-form user text tags.)

### `TagInput`
Free-form multi-tag text input supporting `Enter` or `,` to add chips and `Backspace` to remove the last chip.
- **Props**: `label?: string`, `value?: string[]`, `defaultValue?: string[]` (default `[]`), `placeholder?: string` (default `"Type and press Enter..."`), `maxTags?: number`, `onChange?: (tags: string[]) => void`, `error?: string`, `helperText?: string`, `disabled?: boolean`, `fullWidth?: boolean` (default `true`)
- **Use when**: Keywords, custom labels, email recipients, or skills where users type arbitrary values.

### `Checkbox`
Labeled boolean checkbox.
- **Props**: `label: string` (required), `checked?: boolean`, `defaultChecked?: boolean`, `onChange?: (checked: boolean) => void`, `disabled?: boolean` (default `false`)
- **Use when**: Form opt-ins, terms agreement, or multi-option checklists submitted with a form.

### `Switch`
Labeled toggle switch.
- **Props**: `label: string` (required), `checked?: boolean`, `defaultChecked?: boolean`, `onChange?: (checked: boolean) => void`, `disabled?: boolean` (default `false`)
- **Use when**: Instant on/off settings (e.g., Dark Mode, Email Notifications, Feature Flags).

### `RadioGroup`
Single-choice radio button group with optional per-option helper descriptions.
- **Props**: `label?: string`, `name?: string`, `options: RadioOption[]` (`{ label: string; value: string; description?: string; disabled?: boolean }`), `value?: string`, `defaultValue?: string`, `direction?: "row" | "column"` (default `"column"`), `onChange?: (value: string) => void`, `error?: string`, `disabled?: boolean` (default `false`)
- **Use when**: Choosing 1 option where all choices (and optionally their explanations) should remain visible at once.

### `Slider`
Numeric range slider with optional label and live value readout.
- **Props**: `label?: string`, `value?: number`, `defaultValue?: number` (default `50`), `min?: number` (default `0`), `max?: number` (default `100`), `step?: number` (default `1`), `showValue?: boolean` (default `true`), `onChange?: (value: number) => void`, `disabled?: boolean` (default `false`)
- **Use when**: Price caps, volume, opacity, percentages, or threshold adjustments.

### `Rating`
Star rating display and interactive input.
- **Props**: `label?: string`, `value?: number`, `defaultValue?: number` (default `0`), `max?: number` (default `5`), `readOnly?: boolean` (default `false`), `size?: "sm" | "md" | "lg"` (default `"md"`), `onChange?: (value: number) => void`
- **Use when**: Product reviews (`readOnly`) or feedback rating forms.

### `FileUpload`
Accessible dashed drop-click file picker displaying removable file name chips.
- **Props**: `label?: string` (default `"Upload files"`), `accept?: string`, `multiple?: boolean` (default `false`), `helperText?: string`, `error?: string`, `disabled?: boolean` (default `false`), `onFilesChange?: (files: File[]) => void`
- **Use when**: Uploading images, CSVs, PDFs, or attachments in forms.

### `ImageUpload`
Single and multi-image uploader powered by `react-image-crop` with interactive crop modal (aspect presets, zoom, 90° rotation, circular crop mask), client-side canvas compression (WebP/JPEG conversion, quality scaling, dimension caps, and optional target max byte size), thumbnail gallery, and lightbox previewer.
- **Props**:
  - `label?: string`, `helperText?: string`, `error?: string`, `value?: ImageUploadItem[]`, `defaultValue?: ImageUploadItem[]`, `onChange?: (items: ImageUploadItem[]) => void`
  - `multiple?: boolean` (default `false`), `maxFiles?: number`, `maxSizeBytes?: number`, `accept?: string` (default `"image/*"`), `disabled?: boolean`
  - `cropEnabled?: boolean` (default `true`), `autoOpenCrop?: boolean` (default `true`), `aspect?: number`, `aspectPresets?: ImageAspectPreset[]`, `circularCrop?: boolean`, `ruleOfThirds?: boolean` (default `true`)
  - `compress?: boolean` (default `true`), `compressionQuality?: number` (default `0.8`), `compressedMimeType?: "image/png" | "image/jpeg" | "image/webp"` (defaults to `"image/webp"` when compressing), `maxCompressedSizeBytes?: number`
  - `outputMimeType?: "image/png" | "image/jpeg" | "image/webp"`, `outputQuality?: number` (default `0.92`), `maxOutputWidth?: number`, `maxOutputHeight?: number`, `previewSize?: "sm" | "md" | "lg"` (default `"md"`), `labels?: Partial<ImageUploadLabels>` (`defaultImageUploadLabels` exported)
- **Use when**: Profile avatars, cover banners, or multi-image product galleries needing client-side cropping and preview.

---

## Chapter 7: Data Display & Media

### `DataTable<T>`
Full-featured, strongly-typed data table with client-side search, column sorting, pagination, row selection, bulk actions, column visibility toggle, density toggle, per-row overflow actions, loading skeleton/overlay, error state, empty state, and CSV/JSON export.
- **Key Props**:
  - `columns: DataTableColumn<T>[]` (`{ key, label, align?, width?, sortable?, hidden?, exportValue?, render? }`)
  - `rows: T[]`
  - `rowKey: (keyof T & string) | ((row: T) => string)` (required)
  - `title?: string`, `toolbarActions?: ReactNode`
  - `searchable?: boolean`, `searchPlaceholder?: string`
  - `exportable?: boolean`, `exportFileName?: string` (exports selected rows if any, else filtered/sorted rows as CSV or JSON)
  - `selectable?: boolean`, `selectedKeys?: string[]`, `onSelectionChange?: (keys: string[], rows: T[]) => void`, `bulkActions?: DataTableBulkAction<T>[]` (`{ label, tone?: "primary" | "danger" | "outlined", onClick }`)
  - `rowActions?: (row: T) => DataTableRowAction[]` (`{ label, tone?: "default" | "danger", disabled?, onClick }`)
  - `columnToggle?: boolean`, `densityToggle?: boolean`, `density?: "comfortable" | "compact"` (default `"comfortable"`)
  - `pageSize?: number` (default `10`), `pageSizeOptions?: number[]`, `striped?: boolean`, `stickyHeader?: boolean`
  - `loading?: boolean` (renders `Skeleton variant="table"`), `loadingOverlay?: boolean` + `loadingText?: string` (overlays existing rows via `LoadingOverlay`)
  - `error?: string | null`, `errorDetails?: string`, `onRetry?: () => void`
  - `emptyMessage?: string`, `emptyState?: DataTableEmptyState`
  - `onRowClick?: (row: T) => void`
  - `labels?: DataTableLabels` — localises all built-in UI chrome: `loading`, `empty`, `searchPlaceholder`, `errorTitle`, `retry`, `densityComfortable`, `densityCompact`, `columns`, `export`, `exportWithCount(count)`, `exportCsv`, `exportJson`, `selectedCount(count)`, `clearSelection`, `rowActionsAriaLabel`, `noResultsTitle`, `noResultsDescription(query)`, `clearSearch`, and `pagination?: { rowsPerPage?, displayedRows?({from,to,count}), getItemAriaLabel?(type) }`. Defaults remain English (`defaultDataTableLabels`, `defaultDataTablePaginationLabels` exported).
- **Use when**: Any structured tabular dataset (users, orders, logs, inventory).

### `AttendanceTracker`
Weekly employee/worker attendance calendar grid with week navigation, month calendar jump popover, status marking (`present`, `absent`, `half-day`, `late`, `remote`, `leave`, `holiday`, `unmarked`), optional hours/check-in/out/note editor, bulk day marking, employee search, and per-worker & daily summaries.
- **Props**:
  - `employees: AttendanceEmployee[]` (`{ id, name, role?, department?, avatarSrc?, locked?, entries?: Record<string, AttendanceRecord | AttendanceStatus> }` where `AttendanceRecord` supports `{ status, hours?, checkIn?, checkOut?, note?, locked? }`)
  - `title?: string` (default `"Weekly Attendance"`), `subtitle?: string`, `actions?: ReactNode`
  - `weekStart?: Date | string`, `defaultWeekStart?: Date | string`, `onWeekChange?: (weekStart: Date) => void`, `weekStartsOn?: 0 | 1` (default `1`)
  - `weekendDays?: AttendanceWeekday[]` (default `[0, 6]` for Sun & Sat; e.g. `[0]` for 6-day workweeks, `[5, 6]` for Fri/Sat, `[]` for 7-day shifts)
  - `weekendStatus?: AttendanceStatus` (default `"unmarked"` — set to `"holiday"` to auto-mark unmarked `weekendDays` as holidays)
  - `holidays?: Array<string | AttendanceHoliday>` (`{ date: string; label?: string; status?: AttendanceStatus }` — defaults unmarked cells on those dates to `"holiday"` and shows `label` in the header)
  - `editable?: boolean` (default `true`), `editMode?: "popover" | "cycle"` (default `"popover"`), `allowBulkDayMark?: boolean` (default `true`), `showDetailsEditor?: boolean` (default `true`)
  - `disableFuture?: boolean` (default `false`), `minDate?: Date | string`, `maxDate?: Date | string`, `disabledDates?: Array<Date | string>`, `isEntryDisabled?: (ctx: AttendanceEntryDisableContext) => boolean | string` (lock specific dates, future dates, approved leave, or employees; locked cells show a subtle lock icon + reason tooltip and are skipped by bulk marking)
  - `allowedStatuses?: AttendanceStatus[]`, `statusLabels?: Partial<Record<AttendanceStatus, string>>`
  - `searchable?: boolean` (default `true`), `showLegend?: boolean` (default `true`), `showSummary?: boolean` (default `true`), `showDailySummary?: boolean` (default `true`)
  - `framed?: boolean` (default `true`), `loading?: boolean`, `labels?: Partial<AttendanceTrackerLabels>` (`defaultAttendanceTrackerLabels` exported)
  - `onEntryChange?: (info: AttendanceChangeInfo) => void`, `onBulkDayChange?: (info: AttendanceBulkDayChangeInfo) => void`
- **Use when**: Workforce/employee attendance sheets, shift rosters, or weekly presence & hours tracking.

### `TreeView`
Hierarchical expandable tree view backed by MUI X `RichTreeView` (`@mui/x-tree-view`).
- **Props**: `items: TreeViewNode[]` (`{ id, label, disabled?, children? }`), `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `multiSelect?: boolean`, `checkboxSelection?: boolean`, `selectedItems?: string[] | string | null`, `defaultSelectedItems?: string[] | string | null`, `onSelectedItemsChange?: (selected) => void`, `expandedItems?: string[]`, `defaultExpandedItems?: string[]`, `onExpandedItemsChange?: (expanded: string[]) => void`, `framed?: boolean` (default `true`), `emptyMessage?: string`
- **Use when**: Org charts, file trees, nested categories, or permission scopes.

### `StatCard`
Compact KPI metric card with optional icon badge, sparkline trend, and target progress bar.
- **Props**: `label: string`, `value: string | number`, `change?: string`, `changeTone?: "positive" | "negative" | "neutral"` (default `"neutral"`), `helperText?: string`, `icon?: IconName | ReactNode`, `sparkline?: number[]`, `sparklineLabels?: string[]`, `sparklineVariant?: "line" | "area" | "bar"` (default `"area"`), `sparklineTone?: ChartTone`, `progress?: number`, `progressLabel?: string`, `footer?: ReactNode`
- **Numerals**: `value` and `change` always render with `fontVariantNumeric: "tabular-nums"` for aligned financial/metric digits.
- **Use when**: Dashboard KPI strips inside `<Grid columns={4}>`.

### `Sparkline`
Compact inline trend visualization (`"line" | "area" | "bar"`) with hover scrubbing tooltip.
- **Props**: `data: number[]`, `labels?: string[]`, `variant?: "line" | "area" | "bar"` (default `"area"`), `curve?: "smooth" | "linear"` (default `"smooth"`), `tone?: ChartTone` (default `"primary"`), `color?: string`, `height?: number` (default `44`), `width?: number | string` (default `"100%"`), `showEndDot?: boolean` (default `true`), `showMinMax?: boolean`, `referenceValue?: number`, `valueFormatter?: (v: number) => string`, `interactive?: boolean` (default `true`)
- **Use when**: Compact inline trends inside `StatCard`, `DataTable` cells, or `List` rows.

### `BarChart`
Responsive vertical or horizontal bar chart supporting single series, grouped multi-series, and stacked bars.
- **Props**: `categories: string[]`, `series: ChartSeries[]`, `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `layout?: "vertical" | "horizontal"` (default `"vertical"`), `stacked?: boolean` (default `false`), `height?: number` (default `280`), `showGrid?: boolean` (default `true`), `showLegend?: boolean`, `showValues?: boolean` (default `false`), `valueFormatter?: (v: number) => string`, `barRadius?: number` (default `6`), `framed?: boolean` (default `true`), `loading?: boolean`, `emptyMessage?: string`, `onBarClick?: (info: BarClickInfo) => void`
- **Use when**: Comparing categories, monthly revenue vs expenses, or stacked channel breakdowns.

### `LineChart`
Responsive multi-series line and area chart with smooth monotone or linear interpolation, hover crosshair, and optional reference threshold line.
- **Props**: `categories: string[]`, `series: ChartSeries[]`, `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `variant?: "line" | "area"` (default `"line"`), `curve?: "smooth" | "linear"` (default `"smooth"`), `stacked?: boolean` (default `false`), `height?: number` (default `280`), `strokeWidth?: number` (default `2.5`), `showDots?: boolean` (default `false`), `showGrid?: boolean` (default `true`), `showLegend?: boolean`, `referenceLine?: { value: number; label?: string; tone?: ChartTone }`, `valueFormatter?: (v: number) => string`, `framed?: boolean` (default `true`), `loading?: boolean`, `emptyMessage?: string`, `onPointClick?: (info: LinePointClickInfo) => void`
- **Use when**: Time-series trends, latency/SLA monitoring, or stacked traffic curves.

### `DonutChart`
Interactive donut and pie chart with hover slice emphasis, center KPI readout, and toggleable percentage legend.
- **Props**: `data: DonutChartSegment[]`, `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `variant?: "donut" | "pie"` (default `"donut"`), `size?: number` (default `216`), `thickness?: number` (default `32`), `padAngle?: number` (default `2`), `centerLabel?: string`, `centerValue?: string | number`, `showLegend?: boolean` (default `true`), `legendPosition?: "right" | "bottom"` (default `"right"`), `valueFormatter?: (v: number) => string`, `framed?: boolean` (default `true`), `loading?: boolean`, `emptyMessage?: string`, `onSegmentClick?: (segment, index) => void`
- **Use when**: Proportional share breakdowns (revenue by plan, device share, ticket status mix).

### `RadialGauge`
Semi-circular (`"semi"`) or circular (`"ring"`) KPI meter with smooth arc fill and semantic threshold coloring (`tone="auto"`).
- **Props**: `value: number`, `min?: number` (default `0`), `max?: number` (default `100`), `label?: string`, `subtitle?: string`, `actions?: ReactNode`, `variant?: "semi" | "ring"` (default `"semi"`), `size?: "sm" | "md" | "lg"` (default `"md"`), `thickness?: number` (default `14`), `tone?: ChartTone | "auto"` (default `"auto"`), `valueFormatter?: (v: number) => string`, `showMinMax?: boolean` (default `false`), `framed?: boolean` (default `false`)
- **Use when**: Health scores, SLO compliance, capacity utilization, or goal attainment meters.

### `MetricBreakdown`
Proportional horizontal stacked bar paired with ranked metric rows, percentages, and trend deltas.
- **Props**: `items: MetricBreakdownItem[]`, `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `totalLabel?: string`, `totalValue?: string | number`, `variant?: "both" | "stacked-bar" | "rows"` (default `"both"`), `showPercentage?: boolean` (default `true`), `valueFormatter?: (v: number) => string`, `framed?: boolean` (default `true`), `loading?: boolean`, `emptyMessage?: string`
- **Use when**: Acquisition channels, storage usage breakdown, or conversion funnel stages.

### `HeatmapChart`
Two-dimensional intensity matrix with theme-tinted scale legend, optional cell values, and hover tooltips.
- **Props**: `xLabels: string[]`, `yLabels: string[]`, `data: HeatmapCell[]` (`{ x: number | string; y: number | string; value: number; label?: string }`), `title?: string`, `subtitle?: string`, `actions?: ReactNode`, `tone?: ChartTone` (default `"primary"`), `color?: string`, `showValues?: boolean` (default `false`), `showLegend?: boolean` (default `true`), `cellHeight?: number` (default `30`), `cellGap?: number` (default `4`), `cellRadius?: number` (default `6`), `valueFormatter?: (v: number) => string`, `framed?: boolean` (default `true`), `loading?: boolean`, `emptyMessage?: string`, `onCellClick?: (info: HeatmapClickInfo) => void`
- **Use when**: Activity by day & hour, cohort retention grids, or uptime/latency matrices.

### `KeyValueList`
Outlined label-value summary card.
- **Props**: `items: KeyValueItem[]` (`{ label: string; value: ReactNode }`), `columns?: 1 | 2` (default `1`), `divided?: boolean` (default `true`)
- **Use when**: Order details, user metadata, billing summaries, or configuration specs.

### `List`
Structured vertical list inside an outlined `Paper`.
- **Props**: `items: ListItemData[]` (`{ id: string; title: string; subtitle?: string; meta?: string; avatarName?: string; onClick?: () => void }`), `divided?: boolean` (default `true`)
- **Use when**: Team member lists, simple activity feeds, or clickable settings rows.

### `Timeline`
Vertical chronological event timeline with colored dots and connecting line.
- **Props**: `items: TimelineItem[]` (`{ id: string; title: string; description?: string; timestamp?: string; tone?: "neutral" | "primary" | "success" | "warning" | "error" }`)
- **Use when**: Order tracking, audit logs, deployment history, or milestone feeds.

### `Accordion`
Collapsible disclosure panels.
- **Props**: `items: AccordionItem[]` (`{ id: string; title: string; content: ReactNode; defaultOpen?: boolean }`), `allowMultiple?: boolean` (default `false`)
- **Use when**: FAQs, expandable filter groups, or dense documentation/details.

### `Avatar` & `AvatarGroup`
- **`Avatar`**: `name: string` (auto-computes initials fallback), `src?: string`, `size?: "sm" | "md" | "lg"` (32/40/56px, default `"md"`)
- **`AvatarGroup`**: `avatars: { name: string; src?: string }[]`, `max?: number` (default `4`), `size?: "sm" | "md" | "lg"` (default `"md"`)
- **Use when**: User profiles, comment authors, or stacked team/collaborator badges.

### `Badge`
Compact status pill (`MuiChip`).
- **Props**: `label: string`, `tone?: "neutral" | "primary" | "success" | "warning" | "error" | "info"` (default `"neutral"`), `variant?: "soft" | "solid" | "outlined"` (default `"solid"`), `size?: "sm" | "md"` (default `"sm"`)
- **Soft variant**: Renders a tinted background with a dedicated AA-compliant text color (≥ 4.5:1 for small text): `success` `#166534` on `#DCFCE7`, `warning` `#78350F` on `#FEF3C7`, `error` `#991B1B` on `#FEE2E2`, `info` `#0C4A6E` on `#E0F2FE`, `neutral` `#334155` on `#F1F5F9`, `primary` uses a 12% primary tint with `primary.dark` text.
- **Use when**: Status indicators (`Paid`, `Pending`, `Failed`, `Beta`) inside tables, cards, or headers.

### `Image`
Responsive image frame with aspect ratio, fit, radius, and optional `<figcaption>`.
- **Props**: `src: string`, `alt: string`, `aspectRatio?: "auto" | "16/9" | "4/3" | "1/1"` (default `"auto"`), `fit?: "cover" | "contain"` (default `"cover"`), `radius?: "none" | "sm" | "md" | "lg" | "circle"` (default `"md"`), `caption?: string`
- **Use when**: Thumbnails, product photos, or media previews.

### `Icon`
Encapsulated icon wrapper accepting either a curated string `name` (`IconName`) or a tree-shaken `icon` component from `@workspace/ui-components/icons`.
- **Props**: `name?: IconName`, `icon?: ComponentType<{ sx?: object }>`, `size?: "xs" | "sm" | "md" | "lg"` (14/18/20/26px, default `"md"`), `tone?: "inherit" | "default" | "muted" | "primary" | "secondary" | "success" | "warning" | "error"` (default `"inherit"`), `label?: string` (sets `aria-label`; otherwise `aria-hidden`)
- **Note**: Prefer passing `icon={DashboardIcon}` from `@workspace/ui-components/icons` in production apps for optimal tree-shaking; `name="dashboard"` is convenient for dynamic config/data-driven UIs.

---

## Chapter 8: Feedback, Loading & Error States

### `Alert`
Inline contextual feedback banner (outlined MUI Alert).
- **Props**: `message: string`, `title?: string`, `tone?: "info" | "success" | "warning" | "error"` (default `"info"`), `onClose?: () => void`
- **Use when**: Form validation summaries, inline warnings, or persistent status callouts inside a page or modal.

### `Banner`
Full-width top-of-page announcement bar.
- **Props**: `message: string`, `tone?: "primary" | "info" | "warning"` (default `"primary"`), `actionLabel?: string`, `onAction?: () => void`, `onDismiss?: () => void`
- **Use when**: Site-wide maintenance notices, trial expiration warnings, or product launch promos above `Navbar`.

### `Toast` & `ToastProvider` / `useToast`
- **`useToast()` (recommended)**: Imperative hook available anywhere inside `<ThemeProvider>` (or `<ToastProvider>`):
  - `toast.success(msg, opts?)`, `toast.error(msg, opts?)`, `toast.warning(msg, opts?)`, `toast.info(msg, opts?)`, `toast.show({ message, title?, tone?, variant?, durationMs?, actionLabel?, onAction? })`, `toast.dismiss(id)`, `toast.clearAll()`
- **`ToastProvider`**: `children: ReactNode`, `position?: ToastPosition` (default `"bottom-right"`), `maxToasts?: number` (default `4`). Note: `ThemeProvider` renders a `ToastProvider` automatically; nesting another `ToastProvider` inside `ThemeProvider` becomes a no-op pass-through.
- **`Toast` (declarative)**: `open: boolean`, `message: string`, `onClose: () => void`, `title?`, `tone?: "info" | "success" | "warning" | "error"`, `variant?: "filled" | "outlined" | "standard"` (default `"filled"`), `position?: "bottom-right" | "bottom-left" | "top-right" | "top-left" | "top-center" | "bottom-center"`, `durationMs?: number` (default `4000`), `actionLabel?`, `onAction?`.
- **Use when**: Transient action confirmations ("Saved!", "Copied to clipboard", "Delete failed").

### `Progress`
Determinate horizontal progress bar (`0`–`100`).
- **Props**: `value: number` (clamped 0–100), `label?: string`, `showValue?: boolean` (default `true`), `tone?: "primary" | "success" | "warning" | "error"` (default `"primary"`)
- **Use when**: Upload progress, onboarding completion, quota usage bars.

### `Spinner`
Inline circular loading indicator.
- **Props**: `size?: "sm" | "md" | "lg"` (18/28/40px, default `"md"`), `label?: string`
- **Use when**: Small inline async loading states where a `Skeleton` doesn't fit.

### `Skeleton`
Wave-animated loading placeholder with both primitive shapes and composite layout presets.
- **Props**:
  - `variant?: "text" | "rect" | "circle" | "paragraph" | "card" | "table" | "list" | "stats" | "profile"` (default `"rect"`)
  - `width?: number | string` (default `"100%"`), `height?: number | string` (default `20`)
  - `lines?: number` (for `paragraph`, default `3`)
  - `rows?: number` (for `table`, default `5`), `columns?: number` (for `table`, default `4`)
  - `count?: number` (for `stats`, `card`, `list`, default `3`)
  - `animated?: boolean` (default `true`)
- **Use when**: Initial data fetching before content arrives, matching the target layout (`stats`, `table`, `card`, `list`, `profile`).

### `LoadingOverlay`
Translucent backdrop loader over existing content (or full screen).
- **Props**: `loading: boolean`, `label?: string` (default `"Loading..."`), `description?: string`, `fullScreen?: boolean` (default `false`), `blur?: boolean` (default `true`), `children?: ReactNode`
- **Use when**: Blocking interaction over an already-rendered card/table during refetch, filter update, or full-screen submission.

### `EmptyState`
Centered dashed placeholder when a list, table, search, or page has no items.
- **Props**: `title: string`, `description?: string`, `actionLabel?: string`, `onAction?: () => void`, `secondaryActionLabel?: string`, `onSecondaryAction?: () => void`, `icon?: IconName | ReactNode` (default `"inventory"`), `compact?: boolean` (default `false`)
- **Use when**: Zero-state views ("No projects yet — Create Project", "No matching results — Clear filters").

### `ErrorState`
Resilient error fallback card with semantic presets, error code badge, retry action, and expandable copyable technical details.
- **Props**: `variant?: "generic" | "network" | "server" | "not-found" | "forbidden"` (default `"generic"`), `title?: string`, `message?: string`, `errorCode?: string | number`, `technicalDetails?: string`, `retryLabel?: string` (default `"Try Again"`), `onRetry?: () => void`, `retrying?: boolean`, `secondaryActionLabel?: string`, `onSecondaryAction?: () => void`, `compact?: boolean`, `labels?: Partial<ErrorStateLabels>` (`detailsTitle`, `showDetails`, `hideDetails`, `copy`, `copied`, `errorCodePrefix`), `presetOverrides?: Partial<Record<ErrorStateVariant, { title?: string; message?: string }>>` (localises default preset copy; exported defaults in `defaultErrorStateLabels`).
- **Use when**: Failed API calls, 404/403 pages, or offline notices.

### `ErrorBoundary`
React class error boundary catching runtime render errors in child subtrees and rendering `ErrorState` (with a "Reload Section" reset button) or a custom `fallback`.
- **Props**: `children: ReactNode`, `title?: string`, `message?: string`, `showDetails?: boolean` (default `true`), `fallback?: ReactNode`, `onReset?: () => void`, `onError?: (error: Error, info: ErrorInfo) => void`
- **Use when**: Isolating widgets, charts, or page sections so one crash doesn't break the whole app.

---

## Chapter 9: Overlays & Floating UI

### `Modal`
Accessible centered dialog overlay.
- **Props**: `open: boolean`, `onClose: () => void`, `title?: string`, `description?: string`, `size?: "sm" | "md" | "lg"` (default `"sm"`), `actions?: ReactNode`, `children: ReactNode`
- **Use when**: Create/edit forms, previews, or multi-field dialogs. For simple yes/no confirmations, use `ConfirmDialog`.

### `ConfirmDialog`
Pre-wired confirmation modal built on `Modal` + `Button`.
- **Props**: `open: boolean`, `onClose: () => void`, `onConfirm: () => void`, `title: string`, `message: string`, `confirmLabel?: string` (default `"Confirm"`), `cancelLabel?: string` (default `"Cancel"`), `tone?: "primary" | "danger"` (default `"primary"`), `loading?: boolean` (default `false`)
- **Use when**: Destructive actions (delete item, revoke token) or high-impact confirmations.

### `Drawer`
Slide-out panel anchored left or right with sticky header and optional footer `actions`.
- **Props**: `open: boolean`, `onClose: () => void`, `title?: string`, `anchor?: "left" | "right"` (default `"right"`), `width?: "sm" | "md" | "lg"` (320/420/560px, default `"md"`), `actions?: ReactNode`, `children: ReactNode`
- **Use when**: Filter panels, record detail inspectors, shopping carts, or mobile navigation drawers.

### `Popover`
Click-triggered floating content panel anchored to a `trigger`.
- **Props**: `trigger: ReactNode`, `children: ReactNode`, `placement?: "bottom-start" | "bottom" | "bottom-end" | "top"` (default `"bottom-start"`)
- **Use when**: Rich floating pickers, mini-forms, or interactive info cards. (For action lists, use `DropdownMenu`; for hover hints, use `Tooltip`.)

### `Tooltip`
Hover/focus hint label with arrow.
- **Props**: `content: string`, `placement?: "top" | "bottom" | "left" | "right"` (default `"top"`), `children: ReactElement` (must accept ref/hover props, e.g., `Button`, `IconButton`, `<span>`)
- **Use when**: Clarifying icon-only buttons or truncated labels.

---

## Chapter 10: Icons Reference

Import tree-shakeable components from `@workspace/ui-components/icons`, **or** pass the string key to `<Icon name="..." />`, `EmptyState`, or `Sidebar`:

| String Key (`IconName`) | Component Export (`@workspace/ui-components/icons`) | String Key (`IconName`) | Component Export (`@workspace/ui-components/icons`) |
| --- | --- | --- | --- |
| `"add"` | `AddIcon` | `"lock"` | `LockIcon` |
| `"bell"` | `BellIcon` | `"logout"` | `LogoutIcon` |
| `"calendar"` | `CalendarIcon` | `"menu"` | `MenuIcon` |
| `"cart"` | `CartIcon` | `"moon"` | `MoonIcon` |
| `"chart"` | `ChartIcon` | `"more-vertical"` | `MoreVerticalIcon` |
| `"check"` | `CheckIcon` | `"offer"` | `OfferIcon` |
| `"chevron-down"` | `ChevronDownIcon` | `"orders"` | `OrdersIcon` |
| `"chevron-left"` | `ChevronLeftIcon` | `"palette"` | `PaletteIcon` |
| `"chevron-right"` | `ChevronRightIcon` | `"refresh"` | `RefreshIcon` |
| `"chevron-up"` | `ChevronUpIcon` | `"search"` | `SearchIcon` |
| `"clock"` | `ClockIcon` | `"settings"` | `SettingsIcon` |
| `"close"` | `CloseIcon` | `"shield"` | `ShieldIcon` |
| `"columns"` | `ColumnsIcon` | `"shopping-bag"` | `ShoppingBagIcon` |
| `"copy"` | `CopyIcon` | `"sparkle"` | `SparkleIcon` |
| `"dashboard"` | `DashboardIcon` | `"star"` | `StarIcon` |
| `"delete"` | `DeleteIcon` | `"storefront"` | `StorefrontIcon` |
| `"download"` | `DownloadIcon` | `"success"` | `SuccessIcon` |
| `"edit"` | `EditIcon` | `"sun"` | `SunIcon` |
| `"error"` | `ErrorIcon` | `"tag"` | `TagIcon` |
| `"eye"` | `EyeIcon` | `"upload"` | `UploadIcon` |
| `"eye-off"` | `EyeOffIcon` | `"user"` | `UserIcon` |
| `"filter"` | `FilterIcon` | `"users"` | `UsersIcon` |
| `"heart"` | `HeartIcon` | `"warning"` | `WarningIcon` |
| `"home"` | `HomeIcon` | `"line-chart"` | `LineChartIcon` |
| `"info"` | `InfoIcon` | `"pie-chart"` | `PieChartIcon` |
| `"inventory"` | `InventoryIcon` | `"trending-down"` | `TrendingDownIcon` |
| `"layers"` | `LayersIcon` | `"trending-up"` | `TrendingUpIcon` |

Also exported from `@workspace/ui-components`: `iconRegistry` and type `IconName`.

---

## Composition Recipes

### 1. App Root (`ThemeProvider` + `Navbar` + `Sidebar` + `Container`)
```tsx
import {
  ThemeProvider,
  Navbar,
  Sidebar,
  Container,
  ProfileMenu,
  NotificationMenu,
  Stack,
} from "@workspace/ui-components";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider themeName="ocean" mode="light" enableCssBaseline>
      <Navbar
        brand="Acme Console"
        fullWidth
        actions={
          <Stack direction="row" gap="sm" align="center">
            <NotificationMenu items={[]} />
            <ProfileMenu
              name="Ada Lovelace"
              role="Admin"
              items={[{ label: "Sign out", tone: "danger", onClick: () => {} }]}
            />
          </Stack>
        }
      />
      <Stack direction="row" gap="md" align="stretch">
        <Sidebar
          collapsible
          sections={[
            {
              title: "Workspace",
              items: [
                { label: "Overview", icon: "dashboard", active: true, href: "/" },
                { label: "Orders", icon: "orders", badge: 4, href: "/orders" },
                { label: "Settings", icon: "settings", href: "/settings" },
              ],
            },
          ]}
        />
        <Container maxWidth="xl">{children}</Container>
      </Stack>
    </ThemeProvider>
  );
}
```

### 2. Dashboard Page (`Heading` + `StatCard` + `DataTable` + `ConfirmDialog` + `useToast`)
```tsx
import { useState } from "react";
import {
  Button,
  ConfirmDialog,
  DataTable,
  Grid,
  Heading,
  Stack,
  StatCard,
  Badge,
  useToast,
} from "@workspace/ui-components";

export function OrdersView({ orders }: { orders: Array<{ id: string; customer: string; status: string; total: number }> }) {
  const toast = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Stack gap="lg">
      <Heading variant="h1">Orders</Heading>
      <Grid columns={3} gap="md">
        <StatCard label="Revenue" value="$48,200" change="+12.4%" changeTone="positive" />
        <StatCard label="Open Orders" value={34} change="-3%" changeTone="neutral" />
        <StatCard label="Refunds" value={2} change="+1" changeTone="negative" />
      </Grid>
      <DataTable
        title="Recent Orders"
        rows={orders}
        rowKey="id"
        searchable
        exportable
        columns={[
          { key: "id", label: "Order ID", sortable: true },
          { key: "customer", label: "Customer", sortable: true },
          {
            key: "status",
            label: "Status",
            render: (val) => (
              <Badge label={String(val)} tone={val === "Paid" ? "success" : "warning"} />
            ),
          },
          { key: "total", label: "Total", align: "right", sortable: true },
        ]}
        rowActions={(row) => [
          { label: "Delete", tone: "danger", onClick: () => setDeleteId(row.id) },
        ]}
      />
      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          toast.success(`Deleted order ${deleteId}`);
          setDeleteId(null);
        }}
        title="Delete order?"
        message="This action cannot be undone."
        tone="danger"
        confirmLabel="Delete"
      />
    </Stack>
  );
}
```

### 3. Settings Form (`FormSection` + Inputs + `Switch` + `Button`)
```tsx
import { FormSection, Grid, Input, Select, Switch, Button, Stack } from "@workspace/ui-components";

export function ProfileForm() {
  return (
    <FormSection
      title="Workspace Settings"
      description="Manage display details and notifications."
      actions={
        <Stack direction="row" gap="sm">
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary" type="submit">Save Changes</Button>
        </Stack>
      }
    >
      <Grid columns={2} gap="md">
        <Input label="Workspace Name" defaultValue="Acme Labs" required />
        <Select
          label="Timezone"
          defaultValue="utc"
          options={[
            { label: "UTC", value: "utc" },
            { label: "Asia/Kolkata", value: "ist" },
          ]}
        />
      </Grid>
      <Switch label="Enable weekly digest emails" defaultChecked />
    </FormSection>
  );
}
```
