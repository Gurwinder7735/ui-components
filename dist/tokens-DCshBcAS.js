// src/tokens/colors.ts
var e = {
	brand: {
		primary: "#2563EB",
		primaryHover: "#1D4ED8",
		primaryContrast: "#FFFFFF",
		secondary: "#7C3AED",
		secondaryHover: "#6D28D9",
		secondaryContrast: "#FFFFFF"
	},
	semantic: {
		success: "#16A34A",
		successBg: "#DCFCE7",
		successText: "#166534",
		warning: "#D97706",
		warningBg: "#FEF3C7",
		warningText: "#78350F",
		error: "#DC2626",
		errorBg: "#FEE2E2",
		errorText: "#991B1B",
		info: "#0284C7",
		infoBg: "#E0F2FE",
		infoText: "#0C4A6E"
	},
	neutral: {
		0: "#FFFFFF",
		50: "#F8FAFC",
		100: "#F1F5F9",
		200: "#E2E8F0",
		300: "#CBD5E1",
		400: "#94A3B8",
		500: "#64748B",
		600: "#475569",
		700: "#334155",
		800: "#1E293B",
		900: "#0F172A",
		950: "#020617"
	}
}, t = {
	unit: 8,
	scale: {
		0: "0px",
		1: "4px",
		2: "8px",
		3: "12px",
		4: "16px",
		5: "20px",
		6: "24px",
		8: "32px",
		10: "40px",
		12: "48px"
	},
	radii: {
		none: 0,
		sm: 6,
		md: 10,
		lg: 14,
		pill: 9999
	},
	shadows: {
		sm: "0 1px 2px 0 rgba(15, 23, 42, 0.06)",
		md: "0 4px 12px -2px rgba(15, 23, 42, 0.10)",
		lg: "0 12px 24px -4px rgba(15, 23, 42, 0.14)"
	}
}, n = {
	fontFamily: {
		sans: "\"Inter\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
		mono: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
	},
	fontSize: {
		xs: "0.75rem",
		sm: "0.875rem",
		md: "1rem",
		lg: "1.125rem",
		xl: "1.25rem",
		"2xl": "1.5rem",
		"3xl": "1.875rem",
		"4xl": "2.25rem",
		"5xl": "3rem"
	},
	fontWeight: {
		regular: 400,
		medium: 500,
		semibold: 600,
		bold: 700
	},
	lineHeight: {
		tight: 1.15,
		snug: 1.3,
		normal: 1.55,
		relaxed: 1.65
	}
}, r = {
	"display-lg": {
		fontSize: n.fontSize["5xl"],
		fontWeight: n.fontWeight.bold,
		lineHeight: 1.1,
		letterSpacing: "-0.03em",
		fontFamily: "sans",
		defaultElement: "h1",
		description: "Hero marketing headline"
	},
	"display-md": {
		fontSize: n.fontSize["4xl"],
		fontWeight: n.fontWeight.bold,
		lineHeight: n.lineHeight.tight,
		letterSpacing: "-0.025em",
		fontFamily: "sans",
		defaultElement: "h1",
		description: "Feature or sub-hero headline"
	},
	h1: {
		fontSize: n.fontSize["3xl"],
		fontWeight: n.fontWeight.bold,
		lineHeight: 1.2,
		letterSpacing: "-0.02em",
		fontFamily: "sans",
		defaultElement: "h1",
		description: "Primary page title"
	},
	h2: {
		fontSize: n.fontSize["2xl"],
		fontWeight: n.fontWeight.semibold,
		lineHeight: 1.25,
		letterSpacing: "-0.015em",
		fontFamily: "sans",
		defaultElement: "h2",
		description: "Major section heading"
	},
	h3: {
		fontSize: n.fontSize.xl,
		fontWeight: n.fontWeight.semibold,
		lineHeight: n.lineHeight.snug,
		letterSpacing: "-0.01em",
		fontFamily: "sans",
		defaultElement: "h3",
		description: "Subsection heading"
	},
	h4: {
		fontSize: n.fontSize.lg,
		fontWeight: n.fontWeight.semibold,
		lineHeight: 1.35,
		letterSpacing: "-0.005em",
		fontFamily: "sans",
		defaultElement: "h4",
		description: "Card or group heading"
	},
	lead: {
		fontSize: n.fontSize.lg,
		fontWeight: n.fontWeight.regular,
		lineHeight: n.lineHeight.relaxed,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "p",
		description: "Introductory or hero subtitle copy"
	},
	"body-lg": {
		fontSize: "1.0625rem",
		fontWeight: n.fontWeight.regular,
		lineHeight: n.lineHeight.relaxed,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "p",
		description: "Large editorial paragraph"
	},
	body: {
		fontSize: n.fontSize.md,
		fontWeight: n.fontWeight.regular,
		lineHeight: n.lineHeight.normal,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "p",
		description: "Standard UI and article paragraph"
	},
	"body-sm": {
		fontSize: n.fontSize.sm,
		fontWeight: n.fontWeight.regular,
		lineHeight: 1.5,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "p",
		description: "Compact body, helper copy, or table cells"
	},
	"body-strong": {
		fontSize: n.fontSize.md,
		fontWeight: n.fontWeight.semibold,
		lineHeight: 1.5,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "p",
		description: "Emphasized body text or list item title"
	},
	label: {
		fontSize: n.fontSize.sm,
		fontWeight: n.fontWeight.medium,
		lineHeight: 1.4,
		letterSpacing: "0em",
		fontFamily: "sans",
		defaultElement: "span",
		description: "Form field labels and UI control text"
	},
	caption: {
		fontSize: n.fontSize.xs,
		fontWeight: n.fontWeight.regular,
		lineHeight: 1.4,
		letterSpacing: "0.01em",
		fontFamily: "sans",
		defaultElement: "span",
		description: "Metadata, timestamps, and footnotes"
	},
	overline: {
		fontSize: n.fontSize.xs,
		fontWeight: n.fontWeight.semibold,
		lineHeight: 1.3,
		letterSpacing: "0.08em",
		textTransform: "uppercase",
		fontFamily: "sans",
		defaultElement: "span",
		description: "Eyebrow or category kicker above headings"
	},
	code: {
		fontSize: "0.8125rem",
		fontWeight: n.fontWeight.medium,
		lineHeight: 1.45,
		letterSpacing: "0em",
		fontFamily: "mono",
		defaultElement: "code",
		description: "Inline monospace tokens, IDs, or code snippets"
	},
	metric: {
		fontSize: "2rem",
		fontWeight: n.fontWeight.bold,
		lineHeight: n.lineHeight.tight,
		letterSpacing: "-0.02em",
		fontFamily: "sans",
		fontVariantNumeric: "tabular-nums",
		defaultElement: "span",
		description: "Tabular KPI or dashboard numeric value"
	}
}, i = {
	colors: e,
	typography: n,
	textVariants: r,
	spacing: t
};
export { e as a, t as i, r as n, n as r, i as t };

//# sourceMappingURL=tokens-DCshBcAS.js.map