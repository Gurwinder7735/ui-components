"use client";
import { a as e, i as t, n, r, t as i } from "./tokens-DCshBcAS.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import c from "@mui/material/Accordion";
import l from "@mui/material/AccordionDetails";
import u from "@mui/material/AccordionSummary";
import d from "@mui/material/Typography";
import { Component as f, Fragment as p, createContext as m, useCallback as h, useContext as g, useEffect as _, useId as v, useMemo as y, useRef as b, useState as x } from "react";
import S from "@mui/material/Alert";
import C from "@mui/material/AlertTitle";
import w from "@mui/material/Autocomplete";
import T from "@mui/material/TextField";
import E from "@mui/material/Avatar";
import D from "@mui/material/AvatarGroup";
import O from "@mui/material/Chip";
import { ThemeProvider as k, alpha as A, createTheme as j, useTheme as ee } from "@mui/material/styles";
import M from "@mui/material/Button";
import N from "@mui/material/CircularProgress";
import P from "@mui/material/Box";
import { AddIcon as F, BellIcon as I, CalendarIcon as L, CartIcon as R, ChartIcon as z, CheckIcon as B, ChevronDownIcon as V, ChevronLeftIcon as H, ChevronRightIcon as U, ChevronUpIcon as W, ClockIcon as G, CloseIcon as te, ColumnsIcon as K, CopyIcon as q, DashboardIcon as ne, DeleteIcon as re, DownloadIcon as ie, EditIcon as ae, ErrorIcon as oe, EyeIcon as se, EyeOffIcon as ce, FilterIcon as le, HeartIcon as ue, HomeIcon as de, InfoIcon as fe, InventoryIcon as pe, LayersIcon as me, LineChartIcon as J, LockIcon as he, LogoutIcon as ge, MenuIcon as _e, MoonIcon as ve, MoreVerticalIcon as ye, OfferIcon as be, OrdersIcon as xe, PaletteIcon as Se, PieChartIcon as Ce, RefreshIcon as we, SearchIcon as Te, SettingsIcon as Ee, ShieldIcon as De, ShoppingBagIcon as Oe, SparkleIcon as ke, StarIcon as Ae, StorefrontIcon as je, SuccessIcon as Me, SunIcon as Ne, TagIcon as Pe, TrendingDownIcon as Fe, TrendingUpIcon as Ie, UploadIcon as Le, UserIcon as Re, UsersIcon as ze, WarningIcon as Be } from "./icons/index.js";
import Ve from "@mui/material/Card";
import He from "@mui/material/CardContent";
import Y from "@mui/material/Paper";
import X from "@mui/material/Skeleton";
import Ue from "@mui/material/IconButton";
import We from "@mui/material/Breadcrumbs";
import Ge from "@mui/material/Link";
import Ke from "@mui/material/CardActions";
import qe from "@mui/material/Checkbox";
import Je from "@mui/material/FormControlLabel";
import Ye from "@mui/material/Dialog";
import Xe from "@mui/material/DialogActions";
import Ze from "@mui/material/DialogContent";
import Qe from "@mui/material/DialogTitle";
import $e from "@mui/material/Stack";
import et from "@mui/material/Container";
import tt from "@mui/material/Collapse";
import nt from "@mui/material/Backdrop";
import rt from "@mui/material/InputAdornment";
import it from "@mui/material/Menu";
import at from "@mui/material/MenuItem";
import ot from "@mui/material/Table";
import st from "@mui/material/TableBody";
import ct from "@mui/material/TableCell";
import lt from "@mui/material/TableContainer";
import ut from "@mui/material/TableHead";
import dt from "@mui/material/TablePagination";
import ft from "@mui/material/TableRow";
import pt from "@mui/material/TableSortLabel";
import Z from "@mui/material/Divider";
import mt from "@mui/material/Drawer";
import ht from "@mui/material/List";
import gt from "@mui/material/ListItem";
import _t from "@mui/material/ListItemAvatar";
import vt from "@mui/material/ListItemButton";
import yt from "@mui/material/ListItemText";
import bt from "@mui/material/Tooltip";
import xt from "@mui/material/FormControl";
import St from "@mui/material/FormHelperText";
import Ct from "@mui/material/InputLabel";
import wt from "@mui/material/Select";
import Tt from "@mui/material/AppBar";
import Et from "@mui/material/Toolbar";
import Dt from "@mui/material/Badge";
import Ot from "@mui/material/Popover";
import kt from "@mui/material/Pagination";
import At from "@mui/material/LinearProgress";
import jt from "@mui/material/FormLabel";
import Mt from "@mui/material/Radio";
import Nt from "@mui/material/RadioGroup";
import Pt from "@mui/material/Rating";
import Ft from "@mui/material/ToggleButton";
import It from "@mui/material/ToggleButtonGroup";
import Lt from "@mui/material/ListItemIcon";
import Rt from "@mui/material/Slider";
import zt from "@mui/material/Step";
import Bt from "@mui/material/StepLabel";
import Vt from "@mui/material/Stepper";
import Ht from "@mui/material/Switch";
import Ut from "@mui/material/Tab";
import Wt from "@mui/material/Tabs";
import Gt from "@mui/material/Snackbar";
import Kt from "@mui/material/CssBaseline";
// src/components/icons.tsx
function qt() {
	return /* @__PURE__ */ s("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ o("circle", {
			cx: "11",
			cy: "11",
			r: "8"
		}), /* @__PURE__ */ o("path", { d: "m21 21-4.3-4.3" })]
	});
}
function Jt() {
	return /* @__PURE__ */ s("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ o("path", { d: "M18 6 6 18" }), /* @__PURE__ */ o("path", { d: "m6 6 12 12" })]
	});
}
function Yt({ off: e = !1 }) {
	return e ? /* @__PURE__ */ s("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ o("path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }),
			/* @__PURE__ */ o("path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }),
			/* @__PURE__ */ o("path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }),
			/* @__PURE__ */ o("path", { d: "m2 2 20 20" })
		]
	}) : /* @__PURE__ */ s("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ o("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }), /* @__PURE__ */ o("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		})]
	});
}
function Xt() {
	return /* @__PURE__ */ o("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ o("path", { d: "m6 9 6 6 6-6" })
	});
}
function Zt() {
	return /* @__PURE__ */ s("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ o("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
			/* @__PURE__ */ o("polyline", { points: "17 8 12 3 7 8" }),
			/* @__PURE__ */ o("line", {
				x1: "12",
				x2: "12",
				y1: "3",
				y2: "15"
			})
		]
	});
}
function Qt() {
	return /* @__PURE__ */ s("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ o("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }), /* @__PURE__ */ o("path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" })]
	});
}
function $t() {
	return /* @__PURE__ */ s("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ o("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
			/* @__PURE__ */ o("polyline", { points: "7 10 12 15 17 10" }),
			/* @__PURE__ */ o("line", {
				x1: "12",
				x2: "12",
				y1: "15",
				y2: "3"
			})
		]
	});
}
function en() {
	return /* @__PURE__ */ s("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ o("circle", {
				cx: "12",
				cy: "5",
				r: "1"
			}),
			/* @__PURE__ */ o("circle", {
				cx: "12",
				cy: "12",
				r: "1"
			}),
			/* @__PURE__ */ o("circle", {
				cx: "12",
				cy: "19",
				r: "1"
			})
		]
	});
}
function tn() {
	return /* @__PURE__ */ s("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ o("rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		}), /* @__PURE__ */ o("path", { d: "M12 3v18" })]
	});
}
// src/components/Accordion.tsx
function nn({ items: e, allowMultiple: t = !1 }) {
	let n = e.filter((e) => e.defaultOpen).map((e) => e.id), [r, i] = x(t ? n : n.slice(0, 1));
	function a(e) {
		i((n) => {
			let r = n.includes(e);
			return t ? r ? n.filter((t) => t !== e) : [...n, e] : r ? [] : [e];
		});
	}
	return /* @__PURE__ */ o("div", { children: e.map((e) => /* @__PURE__ */ s(c, {
		expanded: r.includes(e.id),
		onChange: () => a(e.id),
		variant: "outlined",
		disableGutters: !0,
		children: [/* @__PURE__ */ o(u, {
			expandIcon: /* @__PURE__ */ o(Xt, {}),
			children: /* @__PURE__ */ o(d, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: e.title
			})
		}), /* @__PURE__ */ o(l, { children: e.content })]
	}, e.id)) });
}
// src/components/Alert.tsx
function rn({ title: e, message: t, tone: n = "info", onClose: r }) {
	return /* @__PURE__ */ s(S, {
		severity: n,
		onClose: r,
		variant: "outlined",
		children: [e ? /* @__PURE__ */ o(C, { children: e }) : null, t]
	});
}
// src/components/Autocomplete.tsx
function an({ label: e, options: t, value: n, defaultValue: r = "", placeholder: i = "Type to search...", onChange: a, error: s, helperText: c, disabled: l = !1, fullWidth: u = !0 }) {
	let [d, f] = x(r), p = n === void 0 ? d : n, m = t.find((e) => e.value === p) ?? null;
	return /* @__PURE__ */ o(w, {
		options: t,
		value: m,
		disabled: l,
		fullWidth: u,
		size: "small",
		getOptionLabel: (e) => e.label,
		isOptionEqualToValue: (e, t) => e.value === t.value,
		onChange: (e, t) => {
			let r = t?.value ?? "";
			n === void 0 && f(r), a?.(r);
		},
		renderInput: (t) => /* @__PURE__ */ o(T, {
			...t,
			label: e,
			placeholder: i,
			error: !!s,
			helperText: s ?? c
		})
	});
}
// src/components/Avatar.tsx
var on = {
	sm: 32,
	md: 40,
	lg: 56
};
function sn(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function cn({ name: e, src: t, size: n = "md" }) {
	let r = on[n];
	return /* @__PURE__ */ o(E, {
		src: t,
		alt: e,
		sx: {
			width: r,
			height: r,
			fontSize: n === "sm" ? "0.75rem" : n === "lg" ? "1.125rem" : "0.875rem",
			fontWeight: 600,
			bgcolor: "primary.main",
			color: "primary.contrastText"
		},
		children: sn(e)
	});
}
// src/components/AvatarGroup.tsx
var ln = {
	sm: 32,
	md: 40,
	lg: 52
};
function un(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function dn({ avatars: e, max: t = 4, size: n = "md" }) {
	let r = ln[n];
	return /* @__PURE__ */ o(D, {
		max: t,
		sx: {
			justifyContent: "flex-end",
			"& .MuiAvatar-root": {
				width: r,
				height: r,
				fontSize: n === "sm" ? "0.75rem" : "0.875rem"
			}
		},
		children: e.map((e, t) => /* @__PURE__ */ o(E, {
			src: e.src,
			alt: e.name,
			sx: {
				bgcolor: "primary.main",
				color: "primary.contrastText"
			},
			children: un(e.name)
		}, `${e.name}-${t}`))
	});
}
// src/components/Badge.tsx
var fn = {
	neutral: "default",
	primary: "primary",
	success: "success",
	warning: "warning",
	error: "error",
	info: "info"
};
function pn(e, t) {
	switch (e) {
		case "primary": return {
			bgcolor: A(t.palette.mode === "dark" ? t.palette.primary.main : t.projectTheme?.colors.primary ?? t.palette.primary.main, .12),
			color: t.palette.mode === "dark" ? t.palette.primary.main : t.palette.primary.dark
		};
		case "success": return {
			bgcolor: i.colors.semantic.successBg,
			color: i.colors.semantic.successText
		};
		case "warning": return {
			bgcolor: i.colors.semantic.warningBg,
			color: i.colors.semantic.warningText
		};
		case "error": return {
			bgcolor: i.colors.semantic.errorBg,
			color: i.colors.semantic.errorText
		};
		case "info": return {
			bgcolor: i.colors.semantic.infoBg,
			color: i.colors.semantic.infoText
		};
		default: return {
			bgcolor: i.colors.neutral[100],
			color: i.colors.neutral[700]
		};
	}
}
function mn({ label: e, tone: t = "neutral", variant: n = "solid", size: r = "sm" }) {
	let i = n === "soft";
	return /* @__PURE__ */ o(O, {
		label: e,
		color: i ? "default" : fn[t],
		size: r === "sm" ? "small" : "medium",
		variant: n === "outlined" ? "outlined" : "filled",
		sx: i ? (e) => ({
			fontWeight: 600,
			...pn(t, e)
		}) : { fontWeight: 600 }
	});
}
// src/components/Button.tsx
var hn = {
	primary: {
		variant: "contained",
		color: "primary"
	},
	secondary: {
		variant: "contained",
		color: "secondary"
	},
	outlined: {
		variant: "outlined",
		color: "primary"
	},
	ghost: {
		variant: "text",
		color: "primary"
	},
	danger: {
		variant: "contained",
		color: "error"
	}
}, gn = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function Q({ children: e, variant: t = "primary", size: n = "md", fullWidth: r = !1, loading: i = !1, disabled: a = !1, type: s = "button", onClick: c }) {
	let l = hn[t];
	return /* @__PURE__ */ o(M, {
		type: s,
		variant: l.variant,
		color: l.color,
		size: gn[n],
		fullWidth: r,
		disabled: a || i,
		onClick: c,
		startIcon: i ? /* @__PURE__ */ o(N, {
			size: 16,
			color: "inherit"
		}) : void 0,
		children: e
	});
}
// src/components/Icon.tsx
var _n = {
	add: F,
	bell: I,
	calendar: L,
	cart: R,
	chart: z,
	check: B,
	"chevron-down": V,
	"chevron-left": H,
	"chevron-right": U,
	"chevron-up": W,
	clock: G,
	close: te,
	columns: K,
	copy: q,
	dashboard: ne,
	delete: re,
	download: ie,
	edit: ae,
	error: oe,
	eye: se,
	"eye-off": ce,
	filter: le,
	heart: ue,
	home: de,
	info: fe,
	inventory: pe,
	layers: me,
	"line-chart": J,
	lock: he,
	logout: ge,
	menu: _e,
	moon: ve,
	"more-vertical": ye,
	offer: be,
	orders: xe,
	palette: Se,
	"pie-chart": Ce,
	refresh: we,
	search: Te,
	settings: Ee,
	shield: De,
	"shopping-bag": Oe,
	sparkle: ke,
	star: Ae,
	storefront: je,
	success: Me,
	sun: Ne,
	tag: Pe,
	"trending-down": Fe,
	"trending-up": Ie,
	upload: Le,
	user: Re,
	users: ze,
	warning: Be
}, vn = {
	xs: 14,
	sm: 18,
	md: 20,
	lg: 26
}, yn = {
	inherit: "inherit",
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function bn({ name: e, icon: t, size: n = "md", tone: r = "inherit", label: i }) {
	let a = t ?? (e ? _n[e] : null);
	return a ? /* @__PURE__ */ o(P, {
		component: "span",
		"aria-hidden": !i || void 0,
		"aria-label": i,
		sx: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			color: yn[r],
			lineHeight: 0,
			flexShrink: 0
		},
		children: /* @__PURE__ */ o(a, { sx: { fontSize: vn[n] } })
	}) : null;
}
// src/components/EmptyState.tsx
function xn({ title: e, description: t, actionLabel: n, onAction: r, secondaryActionLabel: i, onSecondaryAction: a, icon: c = "inventory", compact: l = !1 }) {
	let u = typeof c == "string" ? /* @__PURE__ */ o(bn, {
		name: c,
		size: "lg",
		tone: "primary"
	}) : c;
	return /* @__PURE__ */ s(P, {
		sx: {
			border: +!l,
			borderColor: "divider",
			borderStyle: l ? "none" : "dashed",
			borderRadius: 2.5,
			px: l ? 2 : 4,
			py: l ? 4 : 6,
			textAlign: "center",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			gap: 1.5
		},
		children: [
			u ? /* @__PURE__ */ o(P, {
				sx: {
					width: 52,
					height: 52,
					borderRadius: "50%",
					bgcolor: "action.hover",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					mb: .5
				},
				children: u
			}) : null,
			/* @__PURE__ */ o(d, {
				variant: "h6",
				sx: { fontWeight: 600 },
				children: e
			}),
			t ? /* @__PURE__ */ o(d, {
				variant: "body2",
				color: "text.secondary",
				sx: { maxWidth: 420 },
				children: t
			}) : null,
			n && r || i && a ? /* @__PURE__ */ s(P, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [i && a ? /* @__PURE__ */ o(Q, {
					variant: "outlined",
					size: "sm",
					onClick: a,
					children: i
				}) : null, n && r ? /* @__PURE__ */ o(Q, {
					variant: "primary",
					size: "sm",
					onClick: r,
					children: n
				}) : null]
			}) : null
		]
	});
}
// src/components/ChartPrimitives.tsx
function Sn({ title: e, subtitle: t, actions: n, framed: r = !0, loading: a = !1, isEmpty: c = !1, emptyMessage: l = "No chart data available.", height: u = 260, children: f }) {
	let p = /* @__PURE__ */ s(P, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 2,
			width: "100%"
		},
		children: [e || t || n ? /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "space-between",
				gap: 2,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ s(P, {
				sx: { minWidth: 0 },
				children: [e ? /* @__PURE__ */ o(d, {
					variant: "h6",
					component: "h3",
					sx: { fontWeight: 600 },
					children: e
				}) : null, t ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mt: .25 },
					children: t
				}) : null]
			}), n ? /* @__PURE__ */ o(P, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1,
					flexShrink: 0
				},
				children: n
			}) : null]
		}) : null, a ? /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 1.5
			},
			children: [/* @__PURE__ */ o(X, {
				variant: "rounded",
				animation: "wave",
				width: "100%",
				height: u
			}), /* @__PURE__ */ s(P, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [
					/* @__PURE__ */ o(X, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					}),
					/* @__PURE__ */ o(X, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					}),
					/* @__PURE__ */ o(X, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					})
				]
			})]
		}) : c ? /* @__PURE__ */ o(xn, {
			title: l,
			icon: "chart",
			compact: !0
		}) : f]
	});
	return r ? /* @__PURE__ */ o(Ve, {
		elevation: 0,
		sx: (e) => ({ boxShadow: (e.tokens?.spacing.shadows ?? i.spacing.shadows).sm }),
		children: /* @__PURE__ */ o(He, {
			sx: { p: 3 },
			children: p
		})
	}) : p;
}
function Cn({ items: e, onToggle: t, align: n = "left", direction: r = "row" }) {
	return e.length === 0 ? null : /* @__PURE__ */ o(P, {
		sx: {
			display: "flex",
			flexDirection: r,
			flexWrap: r === "row" ? "wrap" : "nowrap",
			justifyContent: r === "row" ? {
				left: "flex-start",
				center: "center",
				right: "flex-end"
			}[n] : "flex-start",
			gap: r === "row" ? 1.5 : 1
		},
		children: e.map((e) => {
			let n = !!t;
			return /* @__PURE__ */ s(P, {
				component: n ? "button" : "div",
				type: n ? "button" : void 0,
				"aria-pressed": n ? !e.hidden : void 0,
				onClick: n ? () => t?.(e.id) : void 0,
				sx: (t) => ({
					display: "inline-flex",
					alignItems: "center",
					justifyContent: r === "column" ? "space-between" : "flex-start",
					gap: 1,
					border: 0,
					background: "transparent",
					padding: n ? "2px 6px" : 0,
					margin: n ? "-2px -6px" : 0,
					borderRadius: 1,
					cursor: n ? "pointer" : "default",
					opacity: e.hidden ? .42 : 1,
					color: "text.primary",
					fontFamily: "inherit",
					transition: "opacity 150ms ease, background-color 150ms ease",
					"&:hover": n ? { bgcolor: A(t.palette.text.primary, .05) } : void 0
				}),
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "inline-flex",
						alignItems: "center",
						gap: .75,
						minWidth: 0
					},
					children: [/* @__PURE__ */ o(P, { sx: {
						width: 10,
						height: 10,
						borderRadius: "50%",
						bgcolor: e.color,
						flexShrink: 0
					} }), /* @__PURE__ */ o(d, {
						variant: "caption",
						sx: {
							fontWeight: 500,
							textDecoration: e.hidden ? "line-through" : "none",
							whiteSpace: "nowrap"
						},
						children: e.label
					})]
				}), e.meta ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						fontVariantNumeric: "tabular-nums"
					},
					children: e.meta
				}) : null]
			}, e.id);
		})
	});
}
function wn({ title: e, rows: t, x: n, y: r, containerWidth: i }) {
	if (t.length === 0) return null;
	let a = n > i * .65;
	return /* @__PURE__ */ s(Y, {
		elevation: 3,
		sx: (e) => ({
			position: "absolute",
			left: Math.max(8, Math.min(i - 8, n)),
			top: Math.max(8, r),
			transform: a ? "translate(-105%, -50%)" : "translate(12px, -50%)",
			pointerEvents: "none",
			zIndex: 10,
			px: 1.5,
			py: 1,
			minWidth: 132,
			borderRadius: 1.5,
			border: 1,
			borderColor: "divider",
			bgcolor: e.palette.mode === "dark" ? A(e.palette.background.paper, .96) : A(e.palette.background.paper, .98),
			backdropFilter: "blur(6px)"
		}),
		children: [e ? /* @__PURE__ */ o(d, {
			variant: "caption",
			sx: {
				display: "block",
				fontWeight: 600,
				color: "text.primary",
				mb: .5
			},
			children: e
		}) : null, /* @__PURE__ */ o(P, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: .35
			},
			children: t.map((e, t) => /* @__PURE__ */ s(P, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 2
				},
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "inline-flex",
						alignItems: "center",
						gap: .75
					},
					children: [/* @__PURE__ */ o(P, { sx: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						bgcolor: e.color,
						flexShrink: 0
					} }), /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: e.label
					})]
				}), /* @__PURE__ */ o(d, {
					variant: "caption",
					sx: {
						fontWeight: 700,
						fontVariantNumeric: "tabular-nums"
					},
					children: e.value
				})]
			}, `${e.label}-${t}`))
		})]
	});
}
// src/components/chartUtils.ts
var Tn = [
	"primary",
	"secondary",
	"success",
	"warning",
	"info",
	"error"
], En = [
	"#0EA5E9",
	"#EC4899",
	"#14B8A6",
	"#F59E0B",
	"#8B5CF6",
	"#10B981"
];
function Dn(e, t = {}) {
	if (t.color) return t.color;
	let n = t.tone ?? (t.index !== void 0 && t.index < Tn.length ? Tn[t.index] : void 0);
	if (n) switch (n) {
		case "primary": return e.palette.primary.main;
		case "secondary": return e.palette.secondary.main;
		case "success": return e.palette.success.main;
		case "warning": return e.palette.warning.main;
		case "error": return e.palette.error.main;
		case "info": return e.palette.info.main;
		case "neutral": return e.palette.mode === "dark" ? i.colors.neutral[400] : i.colors.neutral[500];
	}
	return En[(((t.index ?? 0) - Tn.length) % En.length + En.length) % En.length];
}
function On(e, t) {
	if (e <= 0 || !Number.isFinite(e)) return 1;
	let n = Math.floor(Math.log10(e)), r = e / 10 ** n, i;
	return i = t ? r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10 : r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10, i * 10 ** n;
}
function kn(e, t, n = 5) {
	let r = Number.isFinite(e) ? e : 0, i = Number.isFinite(t) ? t : 100, a = Math.min(r, i), o = Math.max(r, i);
	a === o && (a === 0 ? o = 100 : a > 0 ? (a = 0, o *= 1.2) : o = 0);
	let s = On(On(o - a, !1) / Math.max(1, n - 1), !0), c = Math.floor(a / s) * s, l = Math.ceil(o / s) * s, u = [], d = Math.max(0, -Math.floor(Math.log10(s)) + 2), f = 10 ** Math.min(d, 6);
	for (let e = c; e <= l + s * .001; e += s) u.push(Math.round(e * f) / f);
	return {
		min: c,
		max: l,
		step: s,
		ticks: u
	};
}
function An(e) {
	return e.length === 0 ? "" : e.map((e, t) => `${t === 0 ? "M" : "L"} ${e.x.toFixed(2)} ${e.y.toFixed(2)}`).join(" ");
}
function jn(e) {
	let t = e.length;
	if (t === 0) return "";
	if (t === 1) return `M ${e[0].x.toFixed(2)} ${e[0].y.toFixed(2)}`;
	if (t === 2) return An(e);
	let n = [], r = [];
	for (let i = 0; i < t - 1; i += 1) {
		let t = e[i + 1].x - e[i].x, a = e[i + 1].y - e[i].y;
		r.push(t), n.push(t === 0 ? 0 : a / t);
	}
	let i = [n[0]];
	for (let e = 1; e < t - 1; e += 1) {
		let t = n[e - 1], a = n[e];
		if (t * a <= 0) i.push(0);
		else {
			let n = r[e - 1], o = r[e], s = n + o;
			i.push(s === 0 ? 0 : 3 * s / ((s + o) / t + (s + n) / a));
		}
	}
	i.push(n[t - 2]);
	let a = [`M ${e[0].x.toFixed(2)} ${e[0].y.toFixed(2)}`];
	for (let n = 0; n < t - 1; n += 1) {
		let t = e[n], o = e[n + 1], s = r[n] / 3, c = t.x + s, l = t.y + i[n] * s, u = o.x - s, d = o.y - i[n + 1] * s;
		a.push(`C ${c.toFixed(2)} ${l.toFixed(2)}, ${u.toFixed(2)} ${d.toFixed(2)}, ${o.x.toFixed(2)} ${o.y.toFixed(2)}`);
	}
	return a.join(" ");
}
function Mn(e, t) {
	if (t) return t(e);
	let n = Math.abs(e);
	return n >= 1e9 ? `${(e / 1e9).toFixed(n % 1e9 == 0 ? 0 : 1)}B` : n >= 1e6 ? `${(e / 1e6).toFixed(n % 1e6 == 0 ? 0 : 1)}M` : n >= 1e4 ? `${(e / 1e3).toFixed(n % 1e3 == 0 ? 0 : 1)}K` : Number.isInteger(e) ? e.toLocaleString() : e.toLocaleString(void 0, { maximumFractionDigits: 2 });
}
function Nn(e, t) {
	return t ? t(e) : e.toLocaleString(void 0, { maximumFractionDigits: 2 });
}
function Pn(e, t = 560) {
	let [n, r] = x(t);
	return _(() => {
		let t = e.current;
		if (!t) return;
		let n = () => {
			let e = t.getBoundingClientRect().width;
			e > 0 && r(Math.round(e));
		};
		if (n(), typeof ResizeObserver > "u") return;
		let i = new ResizeObserver(n);
		return i.observe(t), () => i.disconnect();
	}, [e]), n;
}
function Fn(e, t, n, r) {
	let i = (r - 90) * Math.PI / 180;
	return {
		x: e + n * Math.cos(i),
		y: t + n * Math.sin(i)
	};
}
function In(e, t, n, r, i) {
	let a = Math.min(359.999, Math.max(.001, i - r)), o = Fn(e, t, n, r), s = Fn(e, t, n, r + a), c = a > 180 ? "1" : "0";
	return [
		"M",
		o.x.toFixed(2),
		o.y.toFixed(2),
		"A",
		n.toFixed(2),
		n.toFixed(2),
		0,
		c,
		1,
		s.x.toFixed(2),
		s.y.toFixed(2)
	].join(" ");
}
function Ln(e, t, n, r, i, a) {
	let o = Math.min(359.999, Math.max(.001, a - i)), s = i + o, c = +(o > 180), l = Fn(e, t, n, i), u = Fn(e, t, n, s);
	if (r <= 0) return [
		`M ${e.toFixed(2)} ${t.toFixed(2)}`,
		`L ${l.x.toFixed(2)} ${l.y.toFixed(2)}`,
		`A ${n.toFixed(2)} ${n.toFixed(2)} 0 ${c} 1 ${u.x.toFixed(2)} ${u.y.toFixed(2)}`,
		"Z"
	].join(" ");
	let d = Fn(e, t, r, s), f = Fn(e, t, r, i);
	return [
		`M ${l.x.toFixed(2)} ${l.y.toFixed(2)}`,
		`A ${n.toFixed(2)} ${n.toFixed(2)} 0 ${c} 1 ${u.x.toFixed(2)} ${u.y.toFixed(2)}`,
		`L ${d.x.toFixed(2)} ${d.y.toFixed(2)}`,
		`A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${c} 0 ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
		"Z"
	].join(" ");
}
// src/components/BarChart.tsx
function Rn({ categories: e, series: t, title: n, subtitle: r, actions: i, layout: a = "vertical", stacked: c = !1, height: l = 280, showGrid: u = !0, showLegend: d, showValues: f = !1, valueFormatter: p, barRadius: m = 6, framed: h = !0, loading: g = !1, emptyMessage: _ = "No bar chart data available.", onBarClick: v }) {
	let S = ee(), C = b(null), w = Pn(C, 560), [T, E] = x({}), [D, O] = x(null), k = y(() => t.map((e, t) => ({
		...e,
		key: e.id ?? `${e.name}-${t}`,
		originalIndex: t,
		resolvedColor: Dn(S, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [t, S]), j = y(() => k.filter((e) => !T[e.key]), [k, T]), M = (e) => {
		E((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, N = e.length === 0 || t.length === 0, F = d ?? t.length > 1, { scale: I } = y(() => {
		if (j.length === 0 || e.length === 0) return { scale: kn(0, 100, 5) };
		let t = 0, n = 0;
		return c ? e.forEach((e, r) => {
			let i = 0, a = 0;
			j.forEach((e) => {
				let t = e.data[r] ?? 0;
				t >= 0 ? i += t : a += t;
			}), n = Math.max(n, i), t = Math.min(t, a);
		}) : j.forEach((r) => {
			e.forEach((e, i) => {
				let a = r.data[i] ?? 0;
				t = Math.min(t, a), n = Math.max(n, a);
			});
		}), { scale: kn(t, n, 5) };
	}, [
		j,
		e,
		c
	]), L = S.palette.text.secondary, R = S.palette.divider, z = I.max - I.min || 1, B = Math.max(I.min, Math.min(I.max, 0)), V = () => {
		let t = f ? 22 : 12, r = Math.max(40, w - 48 - 16), i = Math.max(40, l - t - 32), a = (e) => t + i - (e - I.min) / z * i, d = a(B), h = r / Math.max(1, e.length), g = Math.min(h * .72, c ? 56 : 72), _ = Math.max(1, j.length), y = c || _ === 1 ? 0 : 4, b = c ? g : Math.max(4, (g - y * (_ - 1)) / _), x = Math.max(2, Math.floor(r / 56)), C = Math.max(1, Math.ceil(e.length / x));
		return /* @__PURE__ */ s("svg", {
			width: w,
			height: l,
			viewBox: `0 0 ${w} ${l}`,
			role: "img",
			"aria-label": n ?? "Bar chart",
			style: {
				display: "block",
				overflow: "visible"
			},
			onMouseLeave: () => O(null),
			children: [I.ticks.map((e) => {
				let t = a(e);
				return /* @__PURE__ */ s("g", { children: [u ? /* @__PURE__ */ o("line", {
					x1: 48,
					x2: 48 + r,
					y1: t,
					y2: t,
					stroke: e === 0 ? S.palette.text.disabled : R,
					strokeDasharray: e === 0 ? void 0 : "4 4",
					strokeWidth: 1
				}) : null, /* @__PURE__ */ o("text", {
					x: 40,
					y: t + 4,
					textAnchor: "end",
					fill: L,
					fontSize: 11,
					style: { fontVariantNumeric: "tabular-nums" },
					children: Mn(e, p)
				})] }, e);
			}), e.map((e, n) => {
				let r = 48 + n * h, u = r + (h - g) / 2, _ = D?.catIdx === n, x = 0, w = 0;
				return /* @__PURE__ */ s("g", {
					onMouseMove: (e) => {
						let t = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
						t && O({
							catIdx: n,
							x: r + h / 2,
							y: Math.max(28, Math.min(l - 28, e.clientY - t.top))
						});
					},
					children: [
						/* @__PURE__ */ o("rect", {
							x: r,
							y: t,
							width: h,
							height: i,
							fill: _ ? A(S.palette.primary.main, .06) : "transparent",
							rx: 4
						}),
						j.map((t, r) => {
							let i = t.data[n] ?? 0, l = i, h = B;
							c && (i >= 0 ? (h = x, x += i, l = x) : (h = w, w += i, l = w));
							let g = a(l), S = c ? a(h) : d, C = Math.min(g, S), T = Math.max(i === 0 ? 0 : 2, Math.abs(S - g)), E = c ? u : u + r * (b + y), O = Math.min(m, b / 2, T / 2);
							return /* @__PURE__ */ s("g", { children: [/* @__PURE__ */ o("rect", {
								x: E,
								y: C,
								width: b,
								height: T,
								rx: O,
								fill: t.resolvedColor,
								fillOpacity: D === null || _ ? .92 : .45,
								style: {
									cursor: v ? "pointer" : "default",
									transition: "fill-opacity 150ms ease"
								},
								onClick: () => v?.({
									category: e,
									categoryIndex: n,
									seriesName: t.name,
									seriesIndex: t.originalIndex,
									value: i
								})
							}), f && !c && i !== 0 ? /* @__PURE__ */ o("text", {
								x: E + b / 2,
								y: i >= 0 ? C - 5 : C + T + 12,
								textAnchor: "middle",
								fill: L,
								fontSize: 10,
								fontWeight: 600,
								style: { fontVariantNumeric: "tabular-nums" },
								children: Mn(i, p)
							}) : null] }, t.key);
						}),
						n % C === 0 ? /* @__PURE__ */ o("text", {
							x: r + h / 2,
							y: t + i + 20,
							textAnchor: "middle",
							fill: L,
							fontSize: 11,
							children: e.length > 12 ? `${e.slice(0, 11)}…` : e
						}) : null
					]
				}, `${e}-${n}`);
			})]
		});
	}, H = () => {
		let t = f ? 46 : 18, r = Math.max(40, w - 92 - t), i = Math.max(40, l - 8 - 28), a = (e) => 92 + (e - I.min) / z * r, d = a(B), h = i / Math.max(1, e.length), g = Math.min(h * .7, c ? 28 : 40), _ = Math.max(1, j.length), y = c || _ === 1 ? 0 : 3, b = c ? g : Math.max(4, (g - y * (_ - 1)) / _);
		return /* @__PURE__ */ s("svg", {
			width: w,
			height: l,
			viewBox: `0 0 ${w} ${l}`,
			role: "img",
			"aria-label": n ?? "Horizontal bar chart",
			style: {
				display: "block",
				overflow: "visible"
			},
			onMouseLeave: () => O(null),
			children: [I.ticks.map((e) => {
				let t = a(e);
				return /* @__PURE__ */ s("g", { children: [u ? /* @__PURE__ */ o("line", {
					x1: t,
					x2: t,
					y1: 8,
					y2: 8 + i,
					stroke: e === 0 ? S.palette.text.disabled : R,
					strokeDasharray: e === 0 ? void 0 : "4 4",
					strokeWidth: 1
				}) : null, /* @__PURE__ */ o("text", {
					x: t,
					y: 8 + i + 18,
					textAnchor: "middle",
					fill: L,
					fontSize: 11,
					style: { fontVariantNumeric: "tabular-nums" },
					children: Mn(e, p)
				})] }, e);
			}), e.map((e, t) => {
				let n = 8 + t * h, i = n + (h - g) / 2, l = D?.catIdx === t, u = 0, _ = 0;
				return /* @__PURE__ */ s("g", {
					onMouseMove: (e) => {
						let r = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
						r && O({
							catIdx: t,
							x: Math.max(92, Math.min(w - 20, e.clientX - r.left)),
							y: n + h / 2
						});
					},
					children: [
						/* @__PURE__ */ o("rect", {
							x: 92,
							y: n,
							width: r,
							height: h,
							fill: l ? A(S.palette.primary.main, .06) : "transparent",
							rx: 4
						}),
						/* @__PURE__ */ o("text", {
							x: 82,
							y: n + h / 2 + 4,
							textAnchor: "end",
							fill: L,
							fontSize: 11,
							children: e.length > 13 ? `${e.slice(0, 12)}…` : e
						}),
						j.map((n, r) => {
							let h = n.data[t] ?? 0, g = h, x = B;
							c && (h >= 0 ? (x = u, u += h, g = u) : (x = _, _ += h, g = _));
							let S = c ? a(x) : d, C = a(g), w = Math.min(S, C), T = Math.max(h === 0 ? 0 : 2, Math.abs(C - S)), E = c ? i : i + r * (b + y), O = Math.min(m, b / 2, T / 2);
							return /* @__PURE__ */ s("g", { children: [/* @__PURE__ */ o("rect", {
								x: w,
								y: E,
								width: T,
								height: b,
								rx: O,
								fill: n.resolvedColor,
								fillOpacity: D === null || l ? .92 : .45,
								style: {
									cursor: v ? "pointer" : "default",
									transition: "fill-opacity 150ms ease"
								},
								onClick: () => v?.({
									category: e,
									categoryIndex: t,
									seriesName: n.name,
									seriesIndex: n.originalIndex,
									value: h
								})
							}), f && !c && h !== 0 ? /* @__PURE__ */ o("text", {
								x: h >= 0 ? w + T + 6 : w - 6,
								y: E + b / 2 + 4,
								textAnchor: h >= 0 ? "start" : "end",
								fill: L,
								fontSize: 10,
								fontWeight: 600,
								style: { fontVariantNumeric: "tabular-nums" },
								children: Mn(h, p)
							}) : null] }, n.key);
						})
					]
				}, `${e}-${t}`);
			})]
		});
	}, U = D === null ? [] : j.map((e) => ({
		label: e.name,
		value: Nn(e.data[D.catIdx] ?? 0, p),
		color: e.resolvedColor
	}));
	return /* @__PURE__ */ s(Sn, {
		title: n,
		subtitle: r,
		actions: i,
		framed: h,
		loading: g,
		isEmpty: N,
		emptyMessage: _,
		height: l,
		children: [/* @__PURE__ */ s(P, {
			ref: C,
			sx: {
				position: "relative",
				width: "100%",
				userSelect: "none"
			},
			children: [a === "horizontal" ? H() : V(), D === null ? null : /* @__PURE__ */ o(wn, {
				title: e[D.catIdx],
				rows: U,
				x: D.x,
				y: D.y,
				containerWidth: w
			})]
		}), F ? /* @__PURE__ */ o(Cn, {
			items: k.map((e) => ({
				id: e.key,
				label: e.name,
				color: e.resolvedColor,
				hidden: !!T[e.key]
			})),
			onToggle: k.length > 1 ? M : void 0
		}) : null]
	});
}
// src/components/Banner.tsx
var zn = {
	primary: "primary.main",
	info: "info.main",
	warning: "warning.main"
};
function Bn({ message: e, tone: t = "primary", actionLabel: n, onAction: r, onDismiss: i }) {
	return /* @__PURE__ */ s(P, {
		sx: {
			bgcolor: zn[t],
			color: "#FFFFFF",
			px: 2.5,
			py: 1,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			gap: 2,
			position: "relative"
		},
		children: [
			/* @__PURE__ */ o(d, {
				variant: "body2",
				component: "span",
				sx: {
					color: "inherit",
					fontWeight: 500
				},
				children: e
			}),
			n && r ? /* @__PURE__ */ o(Q, {
				variant: "secondary",
				size: "sm",
				onClick: r,
				children: n
			}) : null,
			i ? /* @__PURE__ */ o(Ue, {
				"aria-label": "Dismiss announcement",
				onClick: i,
				size: "small",
				sx: {
					color: "inherit",
					position: "absolute",
					right: 8
				},
				children: /* @__PURE__ */ o(Jt, {})
			}) : null
		]
	});
}
// src/components/Breadcrumbs.tsx
function Vn({ items: e }) {
	return /* @__PURE__ */ o(We, {
		"aria-label": "breadcrumb",
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return r || !t.href ? /* @__PURE__ */ o(d, {
				color: r ? "text.primary" : "text.secondary",
				variant: "body2",
				sx: { fontWeight: r ? 600 : 400 },
				children: t.label
			}, t.label + n) : /* @__PURE__ */ o(Ge, {
				href: t.href,
				underline: "hover",
				color: "text.secondary",
				variant: "body2",
				children: t.label
			}, t.label + n);
		})
	});
}
// src/components/Card.tsx
var Hn = {
	sm: 2,
	md: 3,
	lg: 4
};
function Un({ title: e, subtitle: t, description: n, elevated: r = !1, padding: a = "md", actions: c, children: l }) {
	let u = Hn[a];
	return /* @__PURE__ */ s(Ve, {
		elevation: r ? 3 : 0,
		sx: (e) => {
			let t = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return { boxShadow: r ? t.lg : t.sm };
		},
		children: [/* @__PURE__ */ s(He, {
			sx: {
				p: u,
				display: "flex",
				flexDirection: "column",
				gap: 1
			},
			children: [
				t ? /* @__PURE__ */ o(d, {
					variant: "overline",
					color: "primary",
					sx: {
						fontWeight: 600,
						letterSpacing: "0.06em"
					},
					children: t
				}) : null,
				e ? /* @__PURE__ */ o(d, {
					variant: "h6",
					component: "h2",
					sx: { fontWeight: 600 },
					children: e
				}) : null,
				n ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					children: n
				}) : null,
				l ? /* @__PURE__ */ o(P, {
					sx: { mt: e || n ? 1 : 0 },
					children: l
				}) : null
			]
		}), c ? /* @__PURE__ */ o(Ke, {
			sx: {
				px: u,
				pb: u,
				pt: 0
			},
			children: c
		}) : null]
	});
}
// src/components/Checkbox.tsx
function Wn({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(Je, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(qe, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/CodeBlock.tsx
function Gn({ code: e, language: t, title: n, showCopy: r = !0 }) {
	let [a, c] = x(!1);
	async function l() {
		try {
			await navigator.clipboard.writeText(e), c(!0), setTimeout(() => c(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(Y, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: [n || t || r ? /* @__PURE__ */ s(P, {
			sx: {
				px: 2,
				py: 1,
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				borderBottom: 1,
				borderColor: "divider",
				bgcolor: "action.hover"
			},
			children: [/* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				sx: { fontWeight: 600 },
				children: n ?? t ?? "Code"
			}), r ? /* @__PURE__ */ o(M, {
				size: "small",
				variant: "text",
				onClick: l,
				children: a ? "Copied" : "Copy"
			}) : null]
		}) : null, /* @__PURE__ */ o(P, {
			component: "pre",
			sx: {
				m: 0,
				p: 2,
				overflowX: "auto",
				fontFamily: i.typography.fontFamily.mono,
				fontSize: "0.8125rem",
				lineHeight: 1.6
			},
			children: /* @__PURE__ */ o("code", { children: e })
		})]
	});
}
// src/components/Modal.tsx
function Kn({ open: e, onClose: t, title: n, description: r, size: i = "sm", actions: a, children: c }) {
	return /* @__PURE__ */ s(Ye, {
		open: e,
		onClose: t,
		maxWidth: i,
		fullWidth: !0,
		children: [
			n ? /* @__PURE__ */ o(Qe, { children: n }) : null,
			/* @__PURE__ */ s(Ze, {
				dividers: !!n,
				children: [r ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 2 },
					children: r
				}) : null, c]
			}),
			a ? /* @__PURE__ */ o(Xe, { children: a }) : null
		]
	});
}
// src/components/Stack.tsx
var qn = {
	xs: .5,
	sm: 1,
	md: 2,
	lg: 3,
	xl: 4
}, Jn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	stretch: "stretch"
}, Yn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	between: "space-between"
};
function Xn({ children: e, direction: t = "column", gap: n = "md", align: r = "stretch", justify: i = "start", wrap: a = !1 }) {
	return /* @__PURE__ */ o($e, {
		direction: t,
		spacing: qn[n],
		sx: {
			alignItems: Jn[r],
			justifyContent: Yn[i],
			flexWrap: a ? "wrap" : "nowrap"
		},
		children: e
	});
}
// src/components/ConfirmDialog.tsx
function Zn({ open: e, onClose: t, onConfirm: n, title: r, message: i, confirmLabel: a = "Confirm", cancelLabel: c = "Cancel", tone: l = "primary", loading: u = !1 }) {
	return /* @__PURE__ */ o(Kn, {
		open: e,
		onClose: t,
		title: r,
		size: "sm",
		actions: /* @__PURE__ */ s(Xn, {
			direction: "row",
			gap: "sm",
			children: [/* @__PURE__ */ o(Q, {
				variant: "ghost",
				onClick: t,
				disabled: u,
				children: c
			}), /* @__PURE__ */ o(Q, {
				variant: l === "danger" ? "danger" : "primary",
				onClick: n,
				loading: u,
				children: a
			})]
		}),
		children: /* @__PURE__ */ o(d, {
			variant: "body2",
			color: "text.secondary",
			children: i
		})
	});
}
// src/components/Container.tsx
var Qn = {
	none: 0,
	sm: 2,
	md: 4,
	lg: 6
};
function $n({ children: e, maxWidth: t = "lg", padding: n = "md" }) {
	return /* @__PURE__ */ o(et, {
		maxWidth: t,
		sx: { py: Qn[n] },
		children: e
	});
}
// src/components/ErrorState.tsx
var er = {
	detailsTitle: "Technical Diagnostics",
	showDetails: "Show technical details",
	hideDetails: "Hide technical details",
	copy: "Copy",
	copied: "Copied",
	errorCodePrefix: "Error"
}, tr = {
	generic: {
		icon: "error",
		title: "Something went wrong",
		message: "We encountered an unexpected issue while loading this section. Please try again."
	},
	network: {
		icon: "warning",
		title: "Connection unavailable",
		message: "Unable to reach the server. Check your internet connection and retry."
	},
	server: {
		icon: "error",
		title: "Service temporarily unavailable",
		message: "Our servers ran into a temporary error. Please wait a moment and try again."
	},
	"not-found": {
		icon: "search",
		title: "Resource not found",
		message: "The item or page you requested could not be found or may have been moved."
	},
	forbidden: {
		icon: "lock",
		title: "Access restricted",
		message: "You do not have permission to view or modify this resource."
	}
};
function nr({ variant: e = "generic", title: t, message: n, errorCode: r, technicalDetails: a, retryLabel: c = "Try Again", onRetry: l, retrying: u = !1, secondaryActionLabel: f, onSecondaryAction: p, compact: m = !1, labels: h, presetOverrides: g }) {
	let [_, v] = x(!1), [y, b] = x(!1), S = {
		...er,
		...h
	}, C = tr[e], w = {
		icon: C.icon,
		title: g?.[e]?.title ?? C.title,
		message: g?.[e]?.message ?? C.message
	};
	async function T() {
		if (a) try {
			await navigator.clipboard.writeText(a), b(!0), setTimeout(() => b(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(Y, {
		variant: m ? "elevation" : "outlined",
		elevation: 0,
		sx: {
			p: m ? 3 : 5,
			borderRadius: 2.5,
			textAlign: "center",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			gap: 1.5,
			bgcolor: m ? "transparent" : "background.paper"
		},
		children: [
			/* @__PURE__ */ o(P, {
				sx: (e) => ({
					width: 52,
					height: 52,
					borderRadius: "50%",
					bgcolor: A(e.palette.error.main, .1),
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}),
				children: /* @__PURE__ */ o(bn, {
					name: w.icon,
					size: "lg",
					tone: "error"
				})
			}),
			r === void 0 ? null : /* @__PURE__ */ o(O, {
				label: `${S.errorCodePrefix} ${r}`,
				size: "small",
				color: "error",
				variant: "outlined"
			}),
			/* @__PURE__ */ o(d, {
				variant: "h6",
				sx: { fontWeight: 600 },
				children: t ?? w.title
			}),
			/* @__PURE__ */ o(d, {
				variant: "body2",
				color: "text.secondary",
				sx: { maxWidth: 460 },
				children: n ?? w.message
			}),
			l || f && p || a ? /* @__PURE__ */ s(P, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [
					l ? /* @__PURE__ */ o(Q, {
						variant: "primary",
						size: "sm",
						loading: u,
						onClick: l,
						children: c
					}) : null,
					f && p ? /* @__PURE__ */ o(Q, {
						variant: "outlined",
						size: "sm",
						onClick: p,
						children: f
					}) : null,
					a ? /* @__PURE__ */ o(Q, {
						variant: "ghost",
						size: "sm",
						onClick: () => v((e) => !e),
						children: _ ? S.hideDetails : S.showDetails
					}) : null
				]
			}) : null,
			a ? /* @__PURE__ */ o(tt, {
				in: _,
				sx: {
					width: "100%",
					maxWidth: 640
				},
				children: /* @__PURE__ */ s(P, {
					sx: {
						mt: 1.5,
						border: 1,
						borderColor: "divider",
						borderRadius: 2,
						textAlign: "left",
						overflow: "hidden",
						bgcolor: "action.hover"
					},
					children: [/* @__PURE__ */ s(P, {
						sx: {
							px: 1.5,
							py: .75,
							borderBottom: 1,
							borderColor: "divider",
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between"
						},
						children: [/* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							sx: { fontWeight: 600 },
							children: S.detailsTitle
						}), /* @__PURE__ */ o(Q, {
							variant: "ghost",
							size: "sm",
							onClick: T,
							children: y ? S.copied : S.copy
						})]
					}), /* @__PURE__ */ o(P, {
						component: "pre",
						sx: {
							m: 0,
							p: 1.5,
							overflowX: "auto",
							fontFamily: i.typography.fontFamily.mono,
							fontSize: "0.75rem",
							lineHeight: 1.55
						},
						children: a
					})]
				})
			}) : null
		]
	});
}
// src/components/LoadingOverlay.tsx
function rr({ loading: e, label: t = "Loading...", description: n, fullScreen: r = !1, blur: i = !0, children: c }) {
	let l = /* @__PURE__ */ s(P, {
		role: "status",
		"aria-live": "polite",
		sx: {
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			textAlign: "center",
			gap: 1.25,
			px: 3,
			py: 2.5,
			borderRadius: 2.5,
			bgcolor: "background.paper",
			border: 1,
			borderColor: "divider",
			boxShadow: 3
		},
		children: [
			/* @__PURE__ */ o(N, {
				size: 32,
				color: "primary"
			}),
			t ? /* @__PURE__ */ o(d, {
				variant: "body2",
				sx: { fontWeight: 600 },
				children: t
			}) : null,
			n ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				sx: { maxWidth: 260 },
				children: n
			}) : null
		]
	});
	return r ? /* @__PURE__ */ s(a, { children: [c, /* @__PURE__ */ o(nt, {
		open: e,
		sx: {
			zIndex: 1500,
			backdropFilter: i ? "blur(3px)" : void 0
		},
		children: l
	})] }) : /* @__PURE__ */ s(P, {
		sx: { position: "relative" },
		children: [c, e ? /* @__PURE__ */ o(P, {
			sx: (e) => ({
				position: "absolute",
				inset: 0,
				zIndex: 10,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				bgcolor: A(e.palette.background.paper, .72),
				backdropFilter: i ? "blur(2px)" : void 0,
				borderRadius: "inherit"
			}),
			children: l
		}) : null]
	});
}
// src/components/SearchInput.tsx
function ir({ placeholder: e = "Search...", value: t, defaultValue: n = "", onChange: r, onSearch: i, disabled: a = !1, fullWidth: s = !0, clearAriaLabel: c = "Clear search" }) {
	let [l, u] = x(n), d = t === void 0 ? l : t;
	function f(e) {
		t === void 0 && u(e), r?.(e);
	}
	return /* @__PURE__ */ o(T, {
		type: "search",
		placeholder: e,
		value: d,
		onChange: (e) => f(e.target.value),
		onKeyDown: (e) => {
			e.key === "Enter" && i?.(d);
		},
		disabled: a,
		fullWidth: s,
		size: "small",
		slotProps: { input: {
			startAdornment: /* @__PURE__ */ o(rt, {
				position: "start",
				children: /* @__PURE__ */ o(qt, {})
			}),
			endAdornment: d ? /* @__PURE__ */ o(rt, {
				position: "end",
				children: /* @__PURE__ */ o(Ue, {
					"aria-label": c,
					onClick: () => {
						f(""), i?.("");
					},
					edge: "end",
					size: "small",
					disabled: a,
					children: /* @__PURE__ */ o(Jt, {})
				})
			}) : void 0
		} }
	});
}
// src/components/Skeleton.tsx
function ar({ variant: e = "rect", width: t = "100%", height: n = 20, lines: r = 3, rows: i = 5, columns: a = 4, count: c = 3, animated: l = !0 }) {
	let u = l ? "wave" : !1;
	return e === "paragraph" ? /* @__PURE__ */ o(P, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1,
			width: t
		},
		children: Array.from({ length: r }).map((e, t) => /* @__PURE__ */ o(X, {
			variant: "text",
			animation: u,
			height: 18,
			width: t === r - 1 ? "68%" : "100%"
		}, t))
	}) : e === "profile" ? /* @__PURE__ */ s(P, {
		sx: {
			display: "flex",
			alignItems: "center",
			gap: 1.5,
			width: t
		},
		children: [/* @__PURE__ */ o(X, {
			variant: "circular",
			animation: u,
			width: 44,
			height: 44
		}), /* @__PURE__ */ s(P, {
			sx: {
				flex: 1,
				display: "flex",
				flexDirection: "column",
				gap: .5
			},
			children: [/* @__PURE__ */ o(X, {
				variant: "text",
				animation: u,
				width: "45%",
				height: 20
			}), /* @__PURE__ */ o(X, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 16
			})]
		})]
	}) : e === "stats" ? /* @__PURE__ */ o(P, {
		sx: {
			display: "grid",
			gap: 2,
			gridTemplateColumns: {
				xs: "1fr",
				sm: "repeat(2, minmax(0, 1fr))",
				md: `repeat(${Math.min(c, 4)}, minmax(0, 1fr))`
			},
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(Y, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2
			},
			children: [
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "55%",
					height: 16
				}),
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "40%",
					height: 36,
					sx: { my: .5 }
				}),
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "70%",
					height: 14
				})
			]
		}, t))
	}) : e === "card" ? /* @__PURE__ */ o(P, {
		sx: {
			display: "grid",
			gap: 2.5,
			gridTemplateColumns: {
				xs: "1fr",
				sm: c > 1 ? "repeat(2, minmax(0, 1fr))" : "1fr",
				md: c >= 3 ? "repeat(3, minmax(0, 1fr))" : c === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr"
			},
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(Y, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2.5
			},
			children: [
				/* @__PURE__ */ o(X, {
					variant: "rounded",
					animation: u,
					height: 130,
					sx: { mb: 2 }
				}),
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "65%",
					height: 24
				}),
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "95%",
					height: 18
				}),
				/* @__PURE__ */ o(X, {
					variant: "text",
					animation: u,
					width: "75%",
					height: 18
				})
			]
		}, t))
	}) : e === "list" ? /* @__PURE__ */ o(Y, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(P, {
			sx: {
				px: 2,
				py: 1.5,
				display: "flex",
				alignItems: "center",
				gap: 1.5,
				borderBottom: +(t < c - 1),
				borderColor: "divider"
			},
			children: [
				/* @__PURE__ */ o(X, {
					variant: "circular",
					animation: u,
					width: 36,
					height: 36
				}),
				/* @__PURE__ */ s(P, {
					sx: { flex: 1 },
					children: [/* @__PURE__ */ o(X, {
						variant: "text",
						animation: u,
						width: "40%",
						height: 20
					}), /* @__PURE__ */ o(X, {
						variant: "text",
						animation: u,
						width: "65%",
						height: 16
					})]
				}),
				/* @__PURE__ */ o(X, {
					variant: "rounded",
					animation: u,
					width: 56,
					height: 22
				})
			]
		}, t))
	}) : e === "table" ? /* @__PURE__ */ s(Y, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: [/* @__PURE__ */ o(P, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: 1,
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(X, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 20
			}, t))
		}), Array.from({ length: i }).map((e, t) => /* @__PURE__ */ o(P, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: +(t < i - 1),
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(X, {
				variant: "text",
				animation: u,
				height: 18
			}, t))
		}, t))]
	}) : /* @__PURE__ */ o(X, {
		variant: {
			text: "text",
			rect: "rounded",
			circle: "circular"
		}[e],
		animation: u,
		width: t,
		height: n
	});
}
// src/components/DataTable.tsx
var $ = {
	loading: "Refreshing data...",
	empty: "No records found.",
	searchPlaceholder: "Filter rows...",
	errorTitle: "Unable to load table data",
	retry: "Try Again",
	densityComfortable: "Comfortable",
	densityCompact: "Compact",
	columns: "Columns",
	export: "Export",
	exportWithCount: (e) => `Export (${e})`,
	exportCsv: "Export as CSV",
	exportJson: "Export as JSON",
	selectedCount: (e) => `${e} selected`,
	clearSelection: "Clear",
	rowActionsAriaLabel: "Row actions",
	noResultsTitle: "No matching results",
	noResultsDescription: (e) => `No records matched "${e}". Try clearing or adjusting your search.`,
	clearSearch: "Clear Search"
}, or = {
	rowsPerPage: "Rows per page",
	displayedRows: ({ from: e, to: t, count: n }) => n === -1 ? `${e}–${t} of more than ${t}` : `${e}–${t} of ${n}`,
	getItemAriaLabel: (e) => {
		switch (e) {
			case "first": return "Go to first page";
			case "last": return "Go to last page";
			case "next": return "Go to next page";
			default: return "Go to previous page";
		}
	}
};
function sr(e) {
	let t = e == null ? "" : String(e);
	return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
}
function cr(e, t, n) {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i);
}
function lr({ title: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingOverlay: c = !1, loadingText: l, error: u = null, errorDetails: f, onRetry: p, emptyMessage: m, emptyState: h, searchable: g = !1, searchPlaceholder: _, exportable: v = !1, exportFileName: b = "export", selectable: S = !1, selectedKeys: C, onSelectionChange: w, bulkActions: T = [], rowActions: E, columnToggle: D = !1, densityToggle: O = !1, density: k = "comfortable", pageSize: A = 10, pageSizeOptions: j, striped: ee = !1, stickyHeader: N = !1, toolbarActions: F, onRowClick: I, labels: L }) {
	let R = {
		loading: L?.loading ?? l ?? $.loading,
		empty: L?.empty ?? m ?? $.empty,
		searchPlaceholder: L?.searchPlaceholder ?? _ ?? $.searchPlaceholder,
		errorTitle: L?.errorTitle ?? $.errorTitle,
		retry: L?.retry ?? $.retry,
		densityComfortable: L?.densityComfortable ?? $.densityComfortable,
		densityCompact: L?.densityCompact ?? $.densityCompact,
		columns: L?.columns ?? $.columns,
		export: L?.export ?? $.export,
		exportWithCount: L?.exportWithCount ?? $.exportWithCount,
		exportCsv: L?.exportCsv ?? $.exportCsv,
		exportJson: L?.exportJson ?? $.exportJson,
		selectedCount: L?.selectedCount ?? $.selectedCount,
		clearSelection: L?.clearSelection ?? $.clearSelection,
		rowActionsAriaLabel: L?.rowActionsAriaLabel ?? $.rowActionsAriaLabel,
		noResultsTitle: L?.noResultsTitle ?? $.noResultsTitle,
		noResultsDescription: L?.noResultsDescription ?? $.noResultsDescription,
		clearSearch: L?.clearSearch ?? $.clearSearch
	}, z = {
		rowsPerPage: L?.pagination?.rowsPerPage ?? or.rowsPerPage,
		displayedRows: L?.pagination?.displayedRows ?? or.displayedRows,
		getItemAriaLabel: L?.pagination?.getItemAriaLabel ?? or.getItemAriaLabel
	}, [B, V] = x(""), [H, U] = x(null), [W, G] = x("asc"), [te, K] = x(0), [q, ne] = x(A), [re, ie] = x(k), [ae, oe] = x(() => t.filter((e) => e.hidden).map((e) => e.key)), [se, ce] = x([]), [le, ue] = x(null), [de, fe] = x(null), [pe, me] = x(null), J = C === void 0 ? se : C, he = y(() => t.filter((e) => !ae.includes(e.key)), [t, ae]);
	function ge(e) {
		return typeof r == "function" ? r(e) : String(e[r]);
	}
	let _e = y(() => {
		let e = B.trim().toLowerCase();
		return e ? n.filter((n) => t.some((t) => {
			let r = n[t.key];
			return r != null && String(r).toLowerCase().includes(e);
		})) : n;
	}, [
		n,
		t,
		B
	]), ve = y(() => H ? [..._e].sort((e, t) => {
		let n = e[H], r = t[H];
		if (n === r) return 0;
		if (n == null) return 1;
		if (r == null) return -1;
		let i = typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r));
		return W === "asc" ? i : -i;
	}) : _e, [
		_e,
		H,
		W
	]), ye = y(() => {
		if (q <= 0) return ve;
		let e = te * q;
		return ve.slice(e, e + q);
	}, [
		ve,
		te,
		q
	]), be = y(() => n.filter((e) => {
		let t = typeof r == "function" ? r(e) : String(e[r]);
		return J.includes(t);
	}), [
		n,
		J,
		r
	]);
	function xe(e) {
		C === void 0 && ce(e);
		let t = n.filter((t) => e.includes(ge(t)));
		w?.(e, t);
	}
	function Se(e) {
		H === e ? G((e) => e === "asc" ? "desc" : "asc") : (U(e), G("asc")), K(0);
	}
	function Ce(e) {
		let t = be.length > 0 ? be : ve;
		if (e === "csv") {
			let e = he.map((e) => sr(e.label)).join(","), n = t.map((e) => he.map((t) => {
				let n = e[t.key];
				return sr(t.exportValue ? t.exportValue(n, e) : n);
			}).join(","));
			cr(`${b}.csv`, [e, ...n].join("\n"), "text/csv;charset=utf-8;");
		} else {
			let e = t.map((e) => {
				let t = {};
				return he.forEach((n) => {
					let r = e[n.key];
					t[n.key] = n.exportValue ? n.exportValue(r, e) : r;
				}), t;
			});
			cr(`${b}.json`, JSON.stringify(e, null, 2), "application/json;charset=utf-8;");
		}
		ue(null);
	}
	let we = ye.map(ge), Te = we.length > 0 && we.every((e) => J.includes(e)), Ee = we.some((e) => J.includes(e)) && !Te, De = !!e || g || v || D || O || !!F, Oe = j && j.length > 0 ? j : Array.from(/* @__PURE__ */ new Set([
		q,
		10,
		25,
		50
	])).sort((e, t) => e - t), ke = he.length + +!!S + +!!E;
	return /* @__PURE__ */ s(Y, {
		variant: "outlined",
		sx: {
			overflow: "hidden",
			borderRadius: 2
		},
		children: [
			De ? /* @__PURE__ */ s(P, {
				sx: {
					p: 2,
					borderBottom: 1,
					borderColor: "divider",
					display: "flex",
					flexWrap: "wrap",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1.5
				},
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 2,
						flex: 1,
						minWidth: 220
					},
					children: [e ? /* @__PURE__ */ o(d, {
						variant: "subtitle1",
						sx: {
							fontWeight: 600,
							whiteSpace: "nowrap"
						},
						children: e
					}) : null, g ? /* @__PURE__ */ o(P, {
						sx: {
							flex: 1,
							maxWidth: 360
						},
						children: /* @__PURE__ */ o(ir, {
							placeholder: R.searchPlaceholder,
							value: B,
							onChange: (e) => {
								V(e), K(0);
							}
						})
					}) : null]
				}), /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						F,
						O ? /* @__PURE__ */ o(M, {
							size: "small",
							variant: "outlined",
							onClick: () => ie((e) => e === "comfortable" ? "compact" : "comfortable"),
							children: re === "compact" ? R.densityComfortable : R.densityCompact
						}) : null,
						D ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(M, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(tn, {}),
							onClick: (e) => fe(e.currentTarget),
							children: R.columns
						}), /* @__PURE__ */ o(it, {
							anchorEl: de,
							open: !!de,
							onClose: () => fe(null),
							children: t.map((e) => {
								let n = !ae.includes(e.key);
								return /* @__PURE__ */ s(at, {
									onClick: () => {
										oe((r) => n ? r.length < t.length - 1 ? [...r, e.key] : r : r.filter((t) => t !== e.key));
									},
									children: [/* @__PURE__ */ o(qe, {
										checked: n,
										size: "small",
										sx: {
											mr: 1,
											p: 0
										}
									}), /* @__PURE__ */ o(d, {
										variant: "body2",
										children: e.label
									})]
								}, e.key);
							})
						})] }) : null,
						v ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(M, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o($t, {}),
							disabled: ve.length === 0,
							onClick: (e) => ue(e.currentTarget),
							children: be.length > 0 ? R.exportWithCount(be.length) : R.export
						}), /* @__PURE__ */ s(it, {
							anchorEl: le,
							open: !!le,
							onClose: () => ue(null),
							children: [/* @__PURE__ */ o(at, {
								onClick: () => Ce("csv"),
								children: R.exportCsv
							}), /* @__PURE__ */ o(at, {
								onClick: () => Ce("json"),
								children: R.exportJson
							})]
						})] }) : null
					]
				})]
			}) : null,
			S && be.length > 0 ? /* @__PURE__ */ s(P, {
				sx: {
					px: 2,
					py: 1,
					bgcolor: "action.selected",
					borderBottom: 1,
					borderColor: "divider",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					flexWrap: "wrap",
					gap: 1
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 600 },
					children: R.selectedCount(be.length)
				}), /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [T.map((e, t) => /* @__PURE__ */ o(M, {
						size: "small",
						variant: e.tone === "outlined" ? "outlined" : "contained",
						color: e.tone === "danger" ? "error" : "primary",
						onClick: () => e.onClick(be),
						children: e.label
					}, `${e.label}-${t}`)), /* @__PURE__ */ o(M, {
						size: "small",
						variant: "text",
						onClick: () => xe([]),
						children: R.clearSelection
					})]
				})]
			}) : null,
			/* @__PURE__ */ o(rr, {
				loading: c,
				label: R.loading,
				children: /* @__PURE__ */ o(lt, {
					sx: N ? { maxHeight: 460 } : void 0,
					children: /* @__PURE__ */ s(ot, {
						stickyHeader: N,
						size: re === "compact" ? "small" : "medium",
						children: [/* @__PURE__ */ o(ut, { children: /* @__PURE__ */ s(ft, { children: [
							S ? /* @__PURE__ */ o(ct, {
								padding: "checkbox",
								sx: { bgcolor: "background.paper" },
								children: /* @__PURE__ */ o(qe, {
									size: "small",
									indeterminate: Ee,
									checked: Te,
									onChange: (e) => {
										e.target.checked ? xe(Array.from(/* @__PURE__ */ new Set([...J, ...we]))) : xe(J.filter((e) => !we.includes(e)));
									}
								})
							}) : null,
							he.map((e) => /* @__PURE__ */ o(ct, {
								align: e.align ?? "left",
								sx: {
									width: e.width,
									fontWeight: 600,
									bgcolor: "background.paper"
								},
								children: e.sortable ? /* @__PURE__ */ o(pt, {
									active: H === e.key,
									direction: H === e.key ? W : "asc",
									onClick: () => Se(e.key),
									children: e.label
								}) : e.label
							}, e.key)),
							E ? /* @__PURE__ */ o(ct, {
								align: "right",
								sx: {
									width: 52,
									bgcolor: "background.paper"
								}
							}) : null
						] }) }), /* @__PURE__ */ o(st, { children: i ? Array.from({ length: Math.min(q, 5) }).map((e, t) => /* @__PURE__ */ o(ft, { children: /* @__PURE__ */ o(ct, {
							colSpan: ke,
							children: /* @__PURE__ */ o(ar, {
								variant: "text",
								height: 22
							})
						}) }, `skeleton-${t}`)) : u ? /* @__PURE__ */ o(ft, { children: /* @__PURE__ */ o(ct, {
							colSpan: ke,
							sx: { p: 0 },
							children: /* @__PURE__ */ o(nr, {
								compact: !0,
								variant: "server",
								title: R.errorTitle,
								message: u,
								technicalDetails: f,
								retryLabel: R.retry,
								onRetry: p
							})
						}) }) : ye.length === 0 ? /* @__PURE__ */ o(ft, { children: /* @__PURE__ */ o(ct, {
							colSpan: ke,
							sx: { p: 0 },
							children: B.trim() ? /* @__PURE__ */ o(xn, {
								compact: !0,
								icon: "search",
								title: R.noResultsTitle,
								description: R.noResultsDescription(B.trim()),
								actionLabel: R.clearSearch,
								onAction: () => {
									V(""), K(0);
								}
							}) : /* @__PURE__ */ o(xn, {
								compact: !0,
								icon: h?.icon ?? "inventory",
								title: h?.title ?? R.empty,
								description: h?.description,
								actionLabel: h?.actionLabel,
								onAction: h?.onAction,
								secondaryActionLabel: h?.secondaryActionLabel,
								onSecondaryAction: h?.onSecondaryAction
							})
						}) }) : ye.map((e, t) => {
							let n = ge(e), r = J.includes(n), i = E ? E(e) : [];
							return /* @__PURE__ */ s(ft, {
								hover: !!I,
								selected: r,
								onClick: I ? () => I(e) : void 0,
								sx: {
									cursor: I ? "pointer" : "default",
									bgcolor: ee && !r && t % 2 == 1 ? "action.hover" : void 0
								},
								children: [
									S ? /* @__PURE__ */ o(ct, {
										padding: "checkbox",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ o(qe, {
											size: "small",
											checked: r,
											onChange: (e) => {
												e.target.checked ? xe([...J, n]) : xe(J.filter((e) => e !== n));
											}
										})
									}) : null,
									he.map((t) => {
										let n = e[t.key];
										return /* @__PURE__ */ o(ct, {
											align: t.align ?? "left",
											children: t.render ? t.render(n, e) : n == null ? "—" : String(n)
										}, t.key);
									}),
									E ? /* @__PURE__ */ o(ct, {
										align: "right",
										onClick: (e) => e.stopPropagation(),
										children: i.length > 0 ? /* @__PURE__ */ o(Ue, {
											"aria-label": R.rowActionsAriaLabel,
											size: "small",
											onClick: (e) => me({
												anchor: e.currentTarget,
												actions: i
											}),
											children: /* @__PURE__ */ o(en, {})
										}) : null
									}) : null
								]
							}, n);
						}) })]
					})
				})
			}),
			pe ? /* @__PURE__ */ o(it, {
				anchorEl: pe.anchor,
				open: !0,
				onClose: () => me(null),
				children: pe.actions.map((e, t) => /* @__PURE__ */ o(at, {
					disabled: e.disabled,
					sx: e.tone === "danger" ? { color: "error.main" } : void 0,
					onClick: () => {
						me(null), e.onClick();
					},
					children: e.label
				}, `${e.label}-${t}`))
			}) : null,
			!u && q > 0 && ve.length > 0 ? /* @__PURE__ */ o(dt, {
				component: "div",
				count: ve.length,
				page: te,
				onPageChange: (e, t) => K(t),
				rowsPerPage: q,
				rowsPerPageOptions: Oe,
				onRowsPerPageChange: (e) => {
					ne(parseInt(e.target.value, 10)), K(0);
				},
				labelRowsPerPage: z.rowsPerPage,
				labelDisplayedRows: ({ from: e, to: t, count: n }) => z.displayedRows({
					from: e,
					to: t,
					count: n
				}),
				getItemAriaLabel: (e) => z.getItemAriaLabel(e)
			}) : null
		]
	});
}
// src/components/DateInput.tsx
function ur({ label: e, name: t, value: n, defaultValue: r, min: i, max: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(T, {
		label: e,
		name: t,
		type: "date",
		value: n,
		defaultValue: r,
		onChange: (e) => s?.(e.target.value),
		error: !!c,
		helperText: c ?? l,
		required: u,
		disabled: d,
		fullWidth: f,
		size: "small",
		slotProps: {
			inputLabel: { shrink: !0 },
			htmlInput: {
				min: i,
				max: a
			}
		}
	});
}
// src/components/Divider.tsx
var dr = {
	sm: 1.5,
	md: 3,
	lg: 5
};
function fr({ label: e, spacing: t = "md" }) {
	return /* @__PURE__ */ o(Z, {
		sx: { my: dr[t] },
		children: e ? /* @__PURE__ */ o(d, {
			variant: "caption",
			color: "text.secondary",
			children: e
		}) : null
	});
}
// src/components/DonutChart.tsx
function pr({ data: e, title: t, subtitle: n, actions: r, variant: i = "donut", size: a = 216, thickness: c = 32, padAngle: l = 2, centerLabel: u, centerValue: f, showLegend: p = !0, legendPosition: m = "right", valueFormatter: h, framed: g = !0, loading: _ = !1, emptyMessage: v = "No distribution data available.", onSegmentClick: b }) {
	let S = ee(), [C, w] = x({}), [T, E] = x(null), D = y(() => e.map((e, t) => ({
		...e,
		key: e.id ?? `${e.label}-${t}`,
		originalIndex: t,
		safeValue: Math.max(0, e.value),
		resolvedColor: Dn(S, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [e, S]), O = y(() => D.filter((e) => !C[e.key] && e.safeValue > 0), [D, C]), k = y(() => O.reduce((e, t) => e + t.safeValue, 0), [O]), A = (e) => {
		w((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, j = e.length === 0 || D.every((e) => e.safeValue <= 0), M = a / 2, N = a / 2, F = a / 2 - 8, I = i === "pie" ? 0 : Math.max(20, F - c), L = O.length > 1 ? l : 0, R = y(() => {
		if (k <= 0) return [];
		let e = 0;
		return O.map((t) => {
			let n = t.safeValue / k, r = n * 360, i = e + L / 2, a = e + r - L / 2;
			return e += r, {
				...t,
				percentage: n * 100,
				startAngle: i,
				endAngle: Math.max(i + .5, a)
			};
		});
	}, [
		O,
		k,
		L
	]), z = y(() => R.find((e) => e.key === T) ?? null, [R, T]), B = z ? z.label : u ?? "Total", V = z ? Nn(z.safeValue, h) : f === void 0 ? Nn(k, h) : f;
	return /* @__PURE__ */ o(Sn, {
		title: t,
		subtitle: n,
		actions: r,
		framed: g,
		loading: _,
		isEmpty: j,
		emptyMessage: v,
		height: a,
		children: /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				flexDirection: m === "right" ? {
					xs: "column",
					sm: "row"
				} : "column",
				alignItems: "center",
				justifyContent: m === "right" ? "space-between" : "center",
				gap: 3
			},
			children: [/* @__PURE__ */ s(P, {
				sx: {
					position: "relative",
					width: a,
					height: a,
					flexShrink: 0,
					userSelect: "none"
				},
				children: [
					/* @__PURE__ */ o("svg", {
						width: a,
						height: a,
						viewBox: `0 0 ${a} ${a}`,
						role: "img",
						"aria-label": t ?? "Donut chart",
						onMouseLeave: () => E(null),
						children: R.map((t) => {
							let n = T === t.key, r = n ? F + 4 : F, i = Ln(M, N, r, I, t.startAngle, t.endAngle);
							return /* @__PURE__ */ o("path", {
								d: i,
								fill: t.resolvedColor,
								fillOpacity: T === null || n ? .94 : .45,
								style: {
									cursor: b ? "pointer" : "default",
									transition: "fill-opacity 150ms ease, d 150ms ease"
								},
								onMouseEnter: () => E(t.key),
								onClick: () => b?.(e[t.originalIndex], t.originalIndex)
							}, t.key);
						})
					}),
					i === "donut" ? /* @__PURE__ */ s(P, {
						sx: {
							position: "absolute",
							inset: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							justifyContent: "center",
							pointerEvents: "none",
							px: 2,
							textAlign: "center"
						},
						children: [
							/* @__PURE__ */ o(d, {
								variant: "caption",
								color: "text.secondary",
								sx: {
									fontWeight: 500,
									maxWidth: I * 1.6,
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap"
								},
								children: B
							}),
							/* @__PURE__ */ o(d, {
								variant: "h5",
								sx: {
									fontWeight: 700,
									fontVariantNumeric: "tabular-nums",
									lineHeight: 1.2
								},
								children: V
							}),
							z ? /* @__PURE__ */ s(d, {
								variant: "caption",
								color: "primary",
								sx: {
									fontWeight: 600,
									fontVariantNumeric: "tabular-nums"
								},
								children: [z.percentage.toFixed(1), "%"]
							}) : null
						]
					}) : null,
					z && i === "pie" ? /* @__PURE__ */ o(wn, {
						rows: [{
							label: z.label,
							value: `${Nn(z.safeValue, h)} (${z.percentage.toFixed(1)}%)`,
							color: z.resolvedColor
						}],
						x: M,
						y: 24,
						containerWidth: a
					}) : null
				]
			}), p ? /* @__PURE__ */ o(P, {
				sx: {
					flex: 1,
					width: m === "right" ? "100%" : "auto",
					minWidth: 0
				},
				children: /* @__PURE__ */ o(Cn, {
					direction: m === "right" ? "column" : "row",
					align: "center",
					items: D.map((e) => {
						let t = !!C[e.key], n = !t && k > 0 ? `${(e.safeValue / k * 100).toFixed(1)}%` : "—";
						return {
							id: e.key,
							label: e.label,
							color: e.resolvedColor,
							hidden: t,
							meta: `${Nn(e.safeValue, h)} (${n})`
						};
					}),
					onToggle: D.length > 1 ? A : void 0
				})
			}) : null]
		})
	});
}
// src/components/Drawer.tsx
var mr = {
	sm: 320,
	md: 420,
	lg: 560
};
function hr({ open: e, onClose: t, title: n, anchor: r = "right", width: i = "md", actions: c, children: l }) {
	return /* @__PURE__ */ o(mt, {
		anchor: r,
		open: e,
		onClose: t,
		children: /* @__PURE__ */ s(P, {
			sx: {
				width: {
					xs: "100vw",
					sm: mr[i]
				},
				height: "100%",
				display: "flex",
				flexDirection: "column"
			},
			children: [
				/* @__PURE__ */ s(P, {
					sx: {
						px: 2.5,
						py: 2,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between"
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "h6",
						sx: { fontWeight: 600 },
						children: n ?? ""
					}), /* @__PURE__ */ o(Ue, {
						"aria-label": "Close drawer",
						onClick: t,
						size: "small",
						children: /* @__PURE__ */ o(Jt, {})
					})]
				}),
				/* @__PURE__ */ o(Z, {}),
				/* @__PURE__ */ o(P, {
					sx: {
						p: 2.5,
						flex: 1,
						overflowY: "auto"
					},
					children: l
				}),
				c ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Z, {}), /* @__PURE__ */ o(P, {
					sx: {
						px: 2.5,
						py: 2,
						display: "flex",
						justifyContent: "flex-end",
						gap: 1
					},
					children: c
				})] }) : null
			]
		})
	});
}
// src/components/DropdownMenu.tsx
function gr({ trigger: e, items: t }) {
	let [n, r] = x(null);
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(P, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => r(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(it, {
		anchorEl: n,
		open: !!n,
		onClose: () => r(null),
		children: t.map((e, t) => /* @__PURE__ */ o(at, {
			disabled: e.disabled,
			sx: e.tone === "danger" ? { color: "error.main" } : void 0,
			onClick: () => {
				r(null), e.onClick();
			},
			children: e.label
		}, `${e.label}-${t}`))
	})] });
}
// src/components/ErrorBoundary.tsx
var _r = class extends f {
	state = { error: null };
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	componentDidCatch(e, t) {
		this.props.onError?.(e, t);
	}
	handleReset = () => {
		this.setState({ error: null }), this.props.onReset?.();
	};
	render() {
		let { error: e } = this.state, { children: t, title: n = "Unexpected application error", message: r = "This section failed to render. You can reset it without losing the rest of the page.", showDetails: i = !0, fallback: a } = this.props;
		if (e) {
			if (a) return a;
			let t = i ? [
				e.name,
				e.message,
				e.stack
			].filter(Boolean).join("\n") : void 0;
			return /* @__PURE__ */ o(nr, {
				variant: "server",
				title: n,
				message: r,
				technicalDetails: t,
				retryLabel: "Reload Section",
				onRetry: this.handleReset
			});
		}
		return t;
	}
};
// src/components/FileUpload.tsx
function vr({ label: e = "Upload files", accept: t, multiple: n = !1, helperText: r, error: i, disabled: a = !1, onFilesChange: c }) {
	let l = b(null), [u, f] = x([]);
	function p(e) {
		if (!e) return;
		let t = Array.from(e);
		f(t), c?.(t);
	}
	return /* @__PURE__ */ s(P, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1
		},
		children: [
			/* @__PURE__ */ o("input", {
				ref: l,
				type: "file",
				hidden: !0,
				accept: t,
				multiple: n,
				disabled: a,
				onChange: (e) => p(e.target.files)
			}),
			/* @__PURE__ */ s(P, {
				role: "button",
				tabIndex: a ? -1 : 0,
				onClick: () => !a && l.current?.click(),
				onKeyDown: (e) => {
					a || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), l.current?.click());
				},
				sx: {
					border: "1px dashed",
					borderColor: i ? "error.main" : "divider",
					borderRadius: 2,
					p: 2.5,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 1,
					cursor: a ? "not-allowed" : "pointer",
					opacity: a ? .6 : 1,
					bgcolor: "background.paper",
					"&:hover": a ? void 0 : { borderColor: "primary.main" }
				},
				children: [
					/* @__PURE__ */ o(Zt, {}),
					/* @__PURE__ */ o(d, {
						variant: "body2",
						sx: { fontWeight: 600 },
						children: e
					}),
					r ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: r
					}) : null
				]
			}),
			u.length > 0 ? /* @__PURE__ */ o(P, {
				sx: {
					display: "flex",
					flexWrap: "wrap",
					gap: .75
				},
				children: u.map((e, t) => /* @__PURE__ */ o(O, {
					label: e.name,
					size: "small",
					onDelete: a ? void 0 : () => {
						let e = u.filter((e, n) => n !== t);
						f(e), c?.(e);
					}
				}, `${e.name}-${t}`))
			}) : null,
			i ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "error",
				children: i
			}) : null
		]
	});
}
// src/components/FilterChips.tsx
function yr({ options: e, value: t, defaultValue: n = [], multiple: r = !0, onChange: i }) {
	let [a, s] = x(n), c = t === void 0 ? a : t;
	function l(e) {
		let n = c.includes(e), a;
		a = r ? n ? c.filter((t) => t !== e) : [...c, e] : n ? [] : [e], t === void 0 && s(a), i?.(a);
	}
	return /* @__PURE__ */ o(P, {
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1
		},
		children: e.map((e) => {
			let t = c.includes(e.value);
			return /* @__PURE__ */ o(O, {
				label: e.label,
				clickable: !0,
				color: t ? "primary" : "default",
				variant: t ? "filled" : "outlined",
				onClick: () => l(e.value)
			}, e.value);
		})
	});
}
// src/components/Footer.tsx
function br({ brand: e, description: t, columns: n = [], copyright: r, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(P, {
		component: "footer",
		sx: {
			bgcolor: "background.paper",
			borderTop: 1,
			borderColor: "divider",
			py: 5
		},
		children: /* @__PURE__ */ s(et, {
			maxWidth: !i && "lg",
			children: [/* @__PURE__ */ s(P, {
				sx: {
					display: "grid",
					gap: 4,
					gridTemplateColumns: {
						xs: "1fr",
						md: n.length > 0 ? "1.4fr repeat(auto-fit, minmax(140px, 1fr))" : "1fr"
					}
				},
				children: [e || t ? /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [e ? /* @__PURE__ */ o(P, {
						sx: {
							fontWeight: 700,
							fontSize: "1.125rem"
						},
						children: e
					}) : null, t ? /* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.secondary",
						sx: { maxWidth: 320 },
						children: t
					}) : null]
				}) : null, n.map((e) => /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: e.title
					}), e.links.map((e) => /* @__PURE__ */ o(Ge, {
						href: e.href,
						underline: "hover",
						color: "text.secondary",
						sx: { fontSize: "0.875rem" },
						children: e.label
					}, e.href + e.label))]
				}, e.title))]
			}), r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Z, { sx: { my: 3 } }), /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: r
			})] }) : null]
		})
	});
}
// src/components/Text.tsx
var xr = {
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Sr({ children: e, variant: t = "body", tone: i = "default", align: a = "left", truncate: s = !1, as: c }) {
	let l = n[t], u = c ?? l.defaultElement;
	return /* @__PURE__ */ o(d, {
		component: u,
		align: a,
		noWrap: s,
		sx: (e) => {
			let n = e.tokens?.textVariants[t] ?? l, a = e.tokens?.typography.fontFamily.mono ?? r.fontFamily.mono;
			return {
				margin: 0,
				color: xr[i],
				fontSize: n.fontSize,
				fontWeight: n.fontWeight,
				lineHeight: n.lineHeight,
				letterSpacing: n.letterSpacing,
				textTransform: n.textTransform ?? "none",
				fontVariantNumeric: n.fontVariantNumeric,
				fontFamily: n.fontFamily === "mono" ? a : e.typography.fontFamily,
				...t === "code" ? {
					px: .75,
					py: .25,
					borderRadius: 1,
					bgcolor: "action.hover"
				} : null
			};
		},
		children: e
	});
}
// src/components/Heading.tsx
function Cr({ children: e, variant: t = "h2", tone: n = "default", align: r = "left", as: i }) {
	return /* @__PURE__ */ o(Sr, {
		variant: t,
		tone: n,
		align: r,
		as: i,
		children: e
	});
}
// src/components/Surface.tsx
var wr = {
	none: 0,
	sm: 2,
	md: 3,
	lg: 4
};
function Tr({ children: e, variant: t = "outlined", padding: n = "md", radius: r = "md" }) {
	return /* @__PURE__ */ o(Y, {
		variant: t === "outlined" ? "outlined" : "elevation",
		elevation: t === "elevated" ? 2 : 0,
		sx: (e) => {
			let a = e.tokens?.spacing.radii ?? i.spacing.radii, o = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return {
				p: wr[n],
				borderRadius: `${a[r]}px`,
				boxShadow: t === "elevated" ? o.md : "none"
			};
		},
		children: e
	});
}
// src/components/FormSection.tsx
function Er({ title: e, description: t, children: n, actions: r }) {
	return /* @__PURE__ */ o(Tr, {
		variant: "outlined",
		padding: "lg",
		children: /* @__PURE__ */ s(Xn, {
			gap: "md",
			children: [
				e || t ? /* @__PURE__ */ s(Xn, {
					gap: "xs",
					children: [e ? /* @__PURE__ */ o(Cr, {
						variant: "h4",
						children: e
					}) : null, t ? /* @__PURE__ */ o(Sr, {
						variant: "body-sm",
						tone: "muted",
						children: t
					}) : null]
				}) : null,
				/* @__PURE__ */ o(Xn, {
					gap: "md",
					children: n
				}),
				r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Z, {}), /* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						justifyContent: "flex-end",
						gap: 1
					},
					children: r
				})] }) : null
			]
		})
	});
}
// src/components/Grid.tsx
var Dr = {
	sm: 1.5,
	md: 2.5,
	lg: 4
};
function Or({ children: e, columns: t = 3, gap: n = "md" }) {
	return /* @__PURE__ */ o(P, {
		sx: {
			display: "grid",
			gap: Dr[n],
			gridTemplateColumns: {
				xs: "1fr",
				sm: t >= 2 ? "repeat(2, minmax(0, 1fr))" : "1fr",
				md: `repeat(${t}, minmax(0, 1fr))`
			}
		},
		children: e
	});
}
// src/components/HeatmapChart.tsx
function kr({ xLabels: e, yLabels: t, data: n, title: r, subtitle: i, actions: a, tone: c = "primary", color: l, showValues: u = !1, showLegend: f = !0, cellHeight: p = 30, cellGap: m = 4, cellRadius: h = 6, valueFormatter: g, framed: _ = !0, loading: v = !1, emptyMessage: S = "No heatmap data available.", onCellClick: C }) {
	let w = ee(), T = b(null), E = Pn(T, 560), [D, O] = x(null), k = Dn(w, {
		tone: c,
		color: l
	}), j = w.palette.mode === "dark" ? A(w.palette.common.white, .05) : A(w.palette.common.black, .04), { cellMap: M, minVal: N, maxVal: F } = y(() => {
		let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
		e.forEach((e, t) => i.set(e, t)), t.forEach((e, t) => a.set(e, t));
		let o = 1e400, s = -1e400;
		return n.forEach((n) => {
			let c = typeof n.x == "number" ? n.x : i.get(n.x) ?? -1, l = typeof n.y == "number" ? n.y : a.get(n.y) ?? -1;
			c >= 0 && c < e.length && l >= 0 && l < t.length && (r.set(`${c}:${l}`, n), o = Math.min(o, n.value), s = Math.max(s, n.value));
		}), Number.isFinite(o) || (o = 0), Number.isFinite(s) || (s = 0), {
			cellMap: r,
			minVal: o,
			maxVal: s
		};
	}, [
		e,
		t,
		n
	]), I = e.length === 0 || t.length === 0 || n.length === 0, L = Math.max(60, E - 60), R = Math.max(1, e.length), z = Math.max(1, t.length), B = Math.max(8, (L - m * (R - 1)) / R), V = 8 + z * p + Math.max(0, z - 1) * m + 26, H = F - N, U = (e) => H <= 0 ? e > 0 ? .75 : .1 : .14 + (e - N) / H * .84, W = Math.max(2, Math.floor(L / 44)), G = Math.max(1, Math.ceil(R / W));
	return /* @__PURE__ */ s(Sn, {
		title: r,
		subtitle: i,
		actions: a,
		framed: _,
		loading: v,
		isEmpty: I,
		emptyMessage: S,
		height: V,
		children: [/* @__PURE__ */ s(P, {
			ref: T,
			sx: {
				position: "relative",
				width: "100%",
				userSelect: "none"
			},
			children: [/* @__PURE__ */ s("svg", {
				width: E,
				height: V,
				viewBox: `0 0 ${E} ${V}`,
				role: "img",
				"aria-label": r ?? "Heatmap chart",
				style: {
					display: "block",
					overflow: "visible"
				},
				onMouseLeave: () => O(null),
				children: [t.map((t, n) => {
					let r = 8 + n * (p + m);
					return /* @__PURE__ */ s("g", { children: [/* @__PURE__ */ o("text", {
						x: 50,
						y: r + p / 2 + 4,
						textAnchor: "end",
						fill: w.palette.text.secondary,
						fontSize: 11,
						children: t.length > 8 ? `${t.slice(0, 7)}…` : t
					}), e.map((e, i) => {
						let a = 60 + i * (B + m), c = M.get(`${i}:${n}`), l = c?.value, d = l === void 0 ? 0 : U(l), f = D?.xIdx === i && D?.yIdx === n;
						return /* @__PURE__ */ s("g", {
							onMouseEnter: () => {
								l !== void 0 && O({
									xIdx: i,
									yIdx: n,
									value: l,
									label: c?.label,
									x: a + B / 2,
									y: r + p / 2
								});
							},
							onClick: () => {
								l !== void 0 && C?.({
									xLabel: e,
									yLabel: t,
									xIndex: i,
									yIndex: n,
									value: l
								});
							},
							children: [/* @__PURE__ */ o("rect", {
								x: a,
								y: r,
								width: B,
								height: p,
								rx: Math.min(h, B / 2, p / 2),
								fill: l === void 0 ? j : k,
								fillOpacity: l === void 0 ? 1 : d,
								stroke: f ? w.palette.text.primary : "transparent",
								strokeWidth: f ? 1.5 : 0,
								style: {
									cursor: l !== void 0 && C ? "pointer" : "default",
									transition: "stroke 120ms ease"
								}
							}), u && l !== void 0 && B >= 24 ? /* @__PURE__ */ o("text", {
								x: a + B / 2,
								y: r + p / 2 + 4,
								textAnchor: "middle",
								fontSize: 10,
								fontWeight: 600,
								fill: d > .55 ? w.palette.getContrastText(k) : w.palette.text.primary,
								style: {
									pointerEvents: "none",
									fontVariantNumeric: "tabular-nums"
								},
								children: Mn(l, g)
							}) : null]
						}, `${i}-${n}`);
					})] }, `${t}-${n}`);
				}), e.map((e, t) => t % G === 0 ? /* @__PURE__ */ o("text", {
					x: 60 + t * (B + m) + B / 2,
					y: V - 6,
					textAnchor: "middle",
					fill: w.palette.text.secondary,
					fontSize: 11,
					children: e.length > 8 ? `${e.slice(0, 7)}…` : e
				}, `${e}-${t}`) : null)]
			}), D ? /* @__PURE__ */ o(wn, {
				title: `${t[D.yIdx]} • ${e[D.xIdx]}`,
				rows: [{
					label: D.label ?? "Value",
					value: Nn(D.value, g),
					color: k
				}],
				x: D.x,
				y: D.y,
				containerWidth: E
			}) : null]
		}), f ? /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				alignItems: "center",
				justifyContent: "flex-end",
				gap: 1
			},
			children: [
				/* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: Mn(N, g)
				}),
				/* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						gap: .5
					},
					children: [
						.14,
						.35,
						.56,
						.78,
						.98
					].map((e, t) => /* @__PURE__ */ o(P, { sx: {
						width: 14,
						height: 10,
						borderRadius: .75,
						bgcolor: A(k, e)
					} }, t))
				}),
				/* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: Mn(F, g)
				})
			]
		}) : null]
	});
}
// src/components/IconButton.tsx
var Ar = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function jr({ label: e, icon: t, variant: n = "ghost", size: r = "md", disabled: i = !1, onClick: a }) {
	return /* @__PURE__ */ o(Ue, {
		"aria-label": e,
		size: Ar[r],
		disabled: i,
		onClick: a,
		sx: {
			borderRadius: 2,
			...n === "outlined" ? {
				border: 1,
				borderColor: "divider"
			} : n === "primary" ? {
				bgcolor: "primary.main",
				color: "primary.contrastText",
				"&:hover": { bgcolor: "primary.dark" }
			} : n === "danger" ? {
				bgcolor: "error.main",
				color: "#FFFFFF",
				"&:hover": { bgcolor: "error.dark" }
			} : void 0
		},
		children: t
	});
}
// src/components/Image.tsx
var Mr = {
	none: "0px",
	sm: "6px",
	md: "10px",
	lg: "16px",
	circle: "9999px"
};
function Nr({ src: e, alt: t, aspectRatio: n = "auto", fit: r = "cover", radius: i = "md", caption: a }) {
	return /* @__PURE__ */ s(P, {
		component: "figure",
		sx: {
			m: 0,
			width: "100%"
		},
		children: [/* @__PURE__ */ o(P, {
			component: "img",
			src: e,
			alt: t,
			sx: {
				display: "block",
				width: "100%",
				aspectRatio: n === "auto" ? void 0 : n,
				objectFit: r,
				borderRadius: Mr[i]
			}
		}), a ? /* @__PURE__ */ o(d, {
			component: "figcaption",
			variant: "caption",
			color: "text.secondary",
			sx: {
				display: "block",
				mt: .75
			},
			children: a
		}) : null]
	});
}
// src/components/Input.tsx
function Pr({ label: e, name: t, type: n = "text", placeholder: r, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(T, {
		label: e,
		name: t,
		type: n,
		placeholder: r,
		value: i,
		defaultValue: a,
		onChange: (e) => s?.(e.target.value),
		error: !!c,
		helperText: c ?? l,
		required: u,
		disabled: d,
		fullWidth: f,
		size: "small"
	});
}
// src/components/KeyValueList.tsx
function Fr({ items: e, columns: t = 1, divided: n = !0 }) {
	return /* @__PURE__ */ o(Y, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(P, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					sm: t === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr"
				}
			},
			children: e.map((r, i) => /* @__PURE__ */ s(P, {
				sx: {
					p: 2,
					display: "flex",
					flexDirection: t === 2 ? "column" : {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					gap: .75,
					borderBottom: n && i < e.length - (t === 2 ? 2 : 1) ? 1 : 0,
					borderColor: "divider"
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { fontWeight: 500 },
					children: r.label
				}), /* @__PURE__ */ o(d, {
					variant: "body2",
					component: "div",
					sx: { fontWeight: 600 },
					children: r.value
				})]
			}, `${r.label}-${i}`))
		})
	});
}
// src/components/Link.tsx
function Ir({ href: e, children: t, external: n = !1, underline: r = "hover" }) {
	return /* @__PURE__ */ o(Ge, {
		href: e,
		underline: r,
		target: n ? "_blank" : void 0,
		rel: n ? "noopener noreferrer" : void 0,
		children: t
	});
}
// src/components/LineChart.tsx
function Lr({ categories: e, series: t, title: n, subtitle: r, actions: i, variant: a = "line", curve: c = "smooth", stacked: l = !1, height: u = 280, strokeWidth: d = 2.5, showDots: f = !1, showGrid: p = !0, showLegend: m, referenceLine: h, valueFormatter: g, framed: _ = !0, loading: S = !1, emptyMessage: C = "No line chart data available.", onPointClick: w }) {
	let T = ee(), E = v(), D = b(null), O = Pn(D, 560), [k, A] = x({}), [j, M] = x(null), N = y(() => t.map((e, t) => ({
		...e,
		key: e.id ?? `${e.name}-${t}`,
		originalIndex: t,
		resolvedColor: Dn(T, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [t, T]), F = y(() => N.filter((e) => !k[e.key]), [N, k]), I = (e) => {
		A((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, L = e.length === 0 || t.length === 0, R = m ?? t.length > 1, { scale: z, stackedTotals: B } = y(() => {
		if (F.length === 0 || e.length === 0) return {
			scale: kn(0, 100, 5),
			stackedTotals: []
		};
		let t = h ? h.value : 1e400, n = h ? h.value : -1e400, r = [];
		if (l) {
			let i = Array(e.length).fill(0);
			t = Math.min(t, 0), F.forEach((a) => {
				let o = [];
				e.forEach((e, r) => {
					i[r] += a.data[r] ?? 0, o.push(i[r]), t = Math.min(t, i[r]), n = Math.max(n, i[r]);
				}), r.push(o);
			});
		} else F.forEach((i) => {
			let a = [];
			e.forEach((e, r) => {
				let o = i.data[r] ?? 0;
				a.push(o), t = Math.min(t, o), n = Math.max(n, o);
			}), r.push(a);
		});
		return Number.isFinite(t) || (t = 0), Number.isFinite(n) || (n = 100), t > 0 && (t = 0), {
			scale: kn(t, n, 5),
			stackedTotals: r
		};
	}, [
		F,
		e,
		l,
		h
	]), V = Math.max(40, O - 48 - 16), H = Math.max(40, u - 14 - 32), U = z.max - z.min || 1, W = (e) => 14 + H - (e - z.min) / U * H, G = (t) => e.length === 1 ? 48 + V / 2 : 48 + t / (e.length - 1) * V, te = (e) => c === "smooth" ? jn(e) : An(e), K = T.palette.text.secondary, q = T.palette.divider, ne = Math.max(2, Math.floor(V / 58)), re = Math.max(1, Math.ceil(e.length / ne)), ie = y(() => {
		let t = W(Math.max(z.min, 0));
		return F.map((n, r) => {
			let i = B[r] ?? [], o = e.map((e, t) => ({
				x: G(t),
				y: W(i[t] ?? 0)
			})), s = te(o), c = "";
			if (a === "area" && o.length > 0) {
				if (l && r > 0) {
					let t = B[r - 1] ?? [], n = [...e.map((e, n) => ({
						x: G(n),
						y: W(t[n] ?? 0)
					}))].reverse();
					c = `${s} ${te(n).replace(/^M/, "L")} Z`;
				} else c = `${s} L ${o[o.length - 1].x.toFixed(2)} ${t.toFixed(2)} L ${o[0].x.toFixed(2)} ${t.toFixed(2)} Z`;
			}
			return {
				series: n,
				points: o,
				linePath: s,
				areaPath: c,
				gradId: `${E}-grad-${n.key}`
			};
		});
	}, [
		F,
		B,
		e,
		V,
		H,
		z,
		a,
		l,
		c,
		E
	]), ae = (t) => {
		if (e.length === 0) return;
		let n = t.currentTarget.getBoundingClientRect(), r = t.clientX - n.left - 48, i = Math.max(0, Math.min(1, r / V)), a = e.length === 1 ? 0 : Math.round(i * (e.length - 1));
		M(a);
	}, oe = j === null ? 0 : G(j), se = j !== null && ie.length > 0 ? ie[0].points[j]?.y ?? 14 + H / 2 : 14 + H / 2, ce = j === null ? [] : F.map((e) => ({
		label: e.name,
		value: Nn(e.data[j] ?? 0, g),
		color: e.resolvedColor
	})), le = h ? Dn(T, { tone: h.tone ?? "warning" }) : void 0;
	return /* @__PURE__ */ s(Sn, {
		title: n,
		subtitle: r,
		actions: i,
		framed: _,
		loading: S,
		isEmpty: L,
		emptyMessage: C,
		height: u,
		children: [/* @__PURE__ */ s(P, {
			ref: D,
			sx: {
				position: "relative",
				width: "100%",
				userSelect: "none"
			},
			children: [/* @__PURE__ */ s("svg", {
				width: O,
				height: u,
				viewBox: `0 0 ${O} ${u}`,
				role: "img",
				"aria-label": n ?? "Line chart",
				style: {
					display: "block",
					overflow: "visible"
				},
				onMouseMove: ae,
				onMouseLeave: () => M(null),
				children: [
					/* @__PURE__ */ o("defs", { children: ie.map((e) => /* @__PURE__ */ s("linearGradient", {
						id: e.gradId,
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "1",
						children: [/* @__PURE__ */ o("stop", {
							offset: "0%",
							stopColor: e.series.resolvedColor,
							stopOpacity: l ? .45 : .28
						}), /* @__PURE__ */ o("stop", {
							offset: "100%",
							stopColor: e.series.resolvedColor,
							stopOpacity: l ? .12 : .02
						})]
					}, e.gradId)) }),
					z.ticks.map((e) => {
						let t = W(e);
						return /* @__PURE__ */ s("g", { children: [p ? /* @__PURE__ */ o("line", {
							x1: 48,
							x2: 48 + V,
							y1: t,
							y2: t,
							stroke: e === 0 ? T.palette.text.disabled : q,
							strokeDasharray: e === 0 ? void 0 : "4 4",
							strokeWidth: 1
						}) : null, /* @__PURE__ */ o("text", {
							x: 40,
							y: t + 4,
							textAnchor: "end",
							fill: K,
							fontSize: 11,
							style: { fontVariantNumeric: "tabular-nums" },
							children: Mn(e, g)
						})] }, e);
					}),
					h && le ? /* @__PURE__ */ s("g", { children: [/* @__PURE__ */ o("line", {
						x1: 48,
						x2: 48 + V,
						y1: W(h.value),
						y2: W(h.value),
						stroke: le,
						strokeWidth: 1.5,
						strokeDasharray: "6 4"
					}), h.label ? /* @__PURE__ */ o("text", {
						x: 48 + V - 4,
						y: W(h.value) - 6,
						textAnchor: "end",
						fill: le,
						fontSize: 11,
						fontWeight: 600,
						children: h.label
					}) : null] }) : null,
					ie.map((t) => /* @__PURE__ */ s("g", { children: [
						a === "area" && t.areaPath ? /* @__PURE__ */ o("path", {
							d: t.areaPath,
							fill: `url(#${t.gradId})`
						}) : null,
						/* @__PURE__ */ o("path", {
							d: t.linePath,
							fill: "none",
							stroke: t.series.resolvedColor,
							strokeWidth: d,
							strokeLinecap: "round",
							strokeLinejoin: "round"
						}),
						f ? t.points.map((n, r) => /* @__PURE__ */ o("circle", {
							cx: n.x,
							cy: n.y,
							r: 3.25,
							fill: t.series.resolvedColor,
							stroke: T.palette.background.paper,
							strokeWidth: 1.5,
							style: { cursor: w ? "pointer" : "default" },
							onClick: () => w?.({
								category: e[r],
								categoryIndex: r,
								seriesName: t.series.name,
								seriesIndex: t.series.originalIndex,
								value: t.series.data[r] ?? 0
							})
						}, r)) : null
					] }, t.series.key)),
					j === null ? null : /* @__PURE__ */ s("g", { children: [/* @__PURE__ */ o("line", {
						x1: oe,
						x2: oe,
						y1: 14,
						y2: 14 + H,
						stroke: T.palette.text.disabled,
						strokeDasharray: "3 3",
						strokeWidth: 1
					}), ie.map((t) => {
						let n = t.points[j];
						return n ? /* @__PURE__ */ o("circle", {
							cx: n.x,
							cy: n.y,
							r: 5,
							fill: t.series.resolvedColor,
							stroke: T.palette.background.paper,
							strokeWidth: 2,
							style: { cursor: w ? "pointer" : "default" },
							onClick: () => w?.({
								category: e[j],
								categoryIndex: j,
								seriesName: t.series.name,
								seriesIndex: t.series.originalIndex,
								value: t.series.data[j] ?? 0
							})
						}, t.series.key) : null;
					})] }),
					e.map((e, t) => t % re === 0 ? /* @__PURE__ */ o("text", {
						x: G(t),
						y: 14 + H + 20,
						textAnchor: "middle",
						fill: j === t ? T.palette.text.primary : K,
						fontWeight: j === t ? 600 : 400,
						fontSize: 11,
						children: e.length > 10 ? `${e.slice(0, 9)}…` : e
					}, `${e}-${t}`) : null)
				]
			}), j === null ? null : /* @__PURE__ */ o(wn, {
				title: e[j],
				rows: ce,
				x: oe,
				y: se,
				containerWidth: O
			})]
		}), R ? /* @__PURE__ */ o(Cn, {
			items: N.map((e) => ({
				id: e.key,
				label: e.name,
				color: e.resolvedColor,
				hidden: !!k[e.key]
			})),
			onToggle: N.length > 1 ? I : void 0
		}) : null]
	});
}
// src/components/List.tsx
function Rr({ items: e, divided: t = !0 }) {
	return /* @__PURE__ */ o(Y, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(ht, {
			disablePadding: !0,
			children: e.map((n, r) => {
				let i = /* @__PURE__ */ s(a, { children: [
					n.avatarName ? /* @__PURE__ */ o(_t, { children: /* @__PURE__ */ o(cn, {
						name: n.avatarName,
						size: "sm"
					}) }) : null,
					/* @__PURE__ */ o(yt, {
						primary: n.title,
						secondary: n.subtitle
					}),
					n.meta ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: n.meta
					}) : null
				] });
				return /* @__PURE__ */ s(p, { children: [n.onClick ? /* @__PURE__ */ o(vt, {
					onClick: n.onClick,
					children: i
				}) : /* @__PURE__ */ o(gt, { children: i }), t && r < e.length - 1 ? /* @__PURE__ */ o(Z, {}) : null] }, n.id);
			})
		})
	});
}
// src/components/MetricBreakdown.tsx
var zr = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
};
function Br({ items: e, title: t, subtitle: n, actions: r, totalLabel: i, totalValue: a, variant: c = "both", showPercentage: l = !0, valueFormatter: u, framed: f = !0, loading: p = !1, emptyMessage: m = "No breakdown data available." }) {
	let h = ee(), [g, _] = x(null), v = y(() => {
		let t = e.reduce((e, t) => e + Math.max(0, t.value), 0), n = Math.max(1, ...e.map((e) => Math.max(0, e.value)));
		return e.map((e, r) => {
			let i = Math.max(0, e.value), a = t > 0 ? i / t * 100 : 0, o = i / n * 100;
			return {
				...e,
				key: e.id ?? `${e.label}-${r}`,
				safeValue: i,
				pct: a,
				barPct: o,
				resolvedColor: Dn(h, {
					tone: e.tone,
					color: e.color,
					index: r
				})
			};
		});
	}, [e, h]), b = y(() => v.reduce((e, t) => e + t.safeValue, 0), [v]), S = e.length === 0 || b <= 0;
	return /* @__PURE__ */ o(Sn, {
		title: t,
		subtitle: n,
		actions: r,
		framed: f,
		loading: p,
		isEmpty: S,
		emptyMessage: m,
		height: 180,
		children: /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 2
			},
			children: [
				i || a !== void 0 ? /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "baseline",
						gap: 1.25
					},
					children: [a === void 0 ? null : /* @__PURE__ */ o(d, {
						variant: "h4",
						sx: {
							fontWeight: 700,
							fontVariantNumeric: "tabular-nums"
						},
						children: a
					}), i ? /* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.secondary",
						children: i
					}) : null]
				}) : null,
				c === "both" || c === "stacked-bar" ? /* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						width: "100%",
						height: 12,
						borderRadius: 999,
						overflow: "hidden",
						gap: "2px",
						bgcolor: h.palette.mode === "dark" ? A(h.palette.common.white, .08) : A(h.palette.common.black, .06)
					},
					children: v.map((e) => {
						let t = e.displayValue ?? Nn(e.safeValue, u), n = g !== null && g !== e.key;
						return /* @__PURE__ */ o(bt, {
							title: `${e.label}: ${t} (${e.pct.toFixed(1)}%)`,
							arrow: !0,
							children: /* @__PURE__ */ o(P, {
								onMouseEnter: () => _(e.key),
								onMouseLeave: () => _(null),
								sx: {
									width: `${e.pct}%`,
									minWidth: e.pct > 0 ? 4 : 0,
									height: "100%",
									bgcolor: e.resolvedColor,
									opacity: n ? .38 : 1,
									transition: "opacity 150ms ease",
									cursor: "default"
								}
							})
						}, e.key);
					})
				}) : null,
				c === "both" || c === "rows" ? /* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1.5
					},
					children: v.map((e) => {
						let t = e.displayValue ?? Nn(e.safeValue, u), n = g === e.key;
						return /* @__PURE__ */ s(P, {
							onMouseEnter: () => _(e.key),
							onMouseLeave: () => _(null),
							sx: {
								display: "flex",
								flexDirection: "column",
								gap: .6,
								opacity: g !== null && !n ? .5 : 1,
								transition: "opacity 150ms ease"
							},
							children: [/* @__PURE__ */ s(P, {
								sx: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1.5
								},
								children: [/* @__PURE__ */ s(P, {
									sx: {
										display: "inline-flex",
										alignItems: "center",
										gap: 1,
										minWidth: 0
									},
									children: [/* @__PURE__ */ o(P, { sx: {
										width: 10,
										height: 10,
										borderRadius: "50%",
										bgcolor: e.resolvedColor,
										flexShrink: 0
									} }), /* @__PURE__ */ o(d, {
										variant: "body2",
										sx: {
											fontWeight: 500,
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap"
										},
										children: e.label
									})]
								}), /* @__PURE__ */ s(P, {
									sx: {
										display: "inline-flex",
										alignItems: "baseline",
										gap: 1.25,
										flexShrink: 0
									},
									children: [
										e.change ? /* @__PURE__ */ o(d, {
											variant: "caption",
											sx: {
												fontWeight: 600,
												fontVariantNumeric: "tabular-nums",
												color: zr[e.changeTone ?? "neutral"]
											},
											children: e.change
										}) : null,
										/* @__PURE__ */ o(d, {
											variant: "body2",
											sx: {
												fontWeight: 600,
												fontVariantNumeric: "tabular-nums"
											},
											children: t
										}),
										l ? /* @__PURE__ */ s(d, {
											variant: "caption",
											color: "text.secondary",
											sx: {
												minWidth: 42,
												textAlign: "right",
												fontVariantNumeric: "tabular-nums"
											},
											children: [e.pct.toFixed(1), "%"]
										}) : null
									]
								})]
							}), /* @__PURE__ */ o(P, {
								sx: {
									width: "100%",
									height: 6,
									borderRadius: 999,
									overflow: "hidden",
									bgcolor: h.palette.mode === "dark" ? A(h.palette.common.white, .08) : A(h.palette.common.black, .05)
								},
								children: /* @__PURE__ */ o(P, { sx: {
									width: `${e.barPct}%`,
									height: "100%",
									borderRadius: 999,
									bgcolor: e.resolvedColor,
									transition: "width 250ms ease"
								} })
							})]
						}, e.key);
					})
				}) : null
			]
		})
	});
}
// src/components/MultiSelect.tsx
function Vr({ label: e, name: t, options: n, value: r, defaultValue: i = [], placeholder: a = "Select options", onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i), g = r === void 0 ? m : r, _ = new Map(n.map((e) => [e.value, e.label]));
	return /* @__PURE__ */ s(xt, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(Ct, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ o(wt, {
				multiple: !0,
				labelId: e ? p : void 0,
				label: e,
				name: t,
				value: g,
				displayEmpty: !0,
				onChange: (e) => {
					let t = e.target.value, n = typeof t == "string" ? t.split(",") : t;
					r === void 0 && h(n), c?.(n);
				},
				renderValue: (e) => e.length === 0 ? /* @__PURE__ */ o(P, {
					component: "span",
					sx: { color: "text.secondary" },
					children: a
				}) : /* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						flexWrap: "wrap",
						gap: .5
					},
					children: e.map((e) => /* @__PURE__ */ o(O, {
						label: _.get(e) ?? e,
						size: "small"
					}, e))
				}),
				children: n.map((e) => /* @__PURE__ */ o(at, {
					value: e.value,
					children: e.label
				}, e.value))
			}),
			l || u ? /* @__PURE__ */ o(St, { children: l ?? u }) : null
		]
	});
}
// src/components/Navbar.tsx
function Hr({ brand: e, links: t = [], actions: n, sticky: r = !0, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(Tt, {
		position: r ? "sticky" : "static",
		color: "default",
		elevation: 0,
		sx: {
			bgcolor: "background.paper",
			borderBottom: 1,
			borderColor: "divider"
		},
		children: /* @__PURE__ */ o(et, {
			maxWidth: !i && "lg",
			children: /* @__PURE__ */ s(Et, {
				disableGutters: !0,
				sx: {
					gap: 3,
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 3
					},
					children: [/* @__PURE__ */ o(P, {
						sx: {
							fontWeight: 700,
							fontSize: "1.125rem"
						},
						children: e
					}), t.length > 0 ? /* @__PURE__ */ o(P, {
						component: "nav",
						sx: {
							display: {
								xs: "none",
								sm: "flex"
							},
							gap: 2.5
						},
						children: t.map((e) => /* @__PURE__ */ o(Ge, {
							href: e.href,
							underline: "none",
							sx: {
								fontSize: "0.9375rem",
								fontWeight: e.active ? 600 : 500,
								color: e.active ? "primary.main" : "text.secondary",
								"&:hover": { color: "text.primary" }
							},
							children: e.label
						}, e.href + e.label))
					}) : null]
				}), n ? /* @__PURE__ */ o(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1.5
					},
					children: n
				}) : null]
			})
		})
	});
}
// src/components/NotificationMenu.tsx
function Ur({ items: e, onMarkAllRead: t, onClear: n, emptyMessage: r = "You are all caught up." }) {
	let [i, c] = x(null), l = e.filter((e) => e.unread).length;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Ue, {
		"aria-label": "Notifications",
		onClick: (e) => c(e.currentTarget),
		size: "small",
		sx: {
			border: 1,
			borderColor: "divider",
			borderRadius: 2
		},
		children: /* @__PURE__ */ o(Dt, {
			badgeContent: l,
			color: "error",
			children: /* @__PURE__ */ o(Qt, {})
		})
	}), /* @__PURE__ */ s(Ot, {
		open: !!i,
		anchorEl: i,
		onClose: () => c(null),
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "right"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "right"
		},
		slotProps: { paper: { sx: {
			width: {
				xs: 300,
				sm: 360
			},
			mt: 1,
			borderRadius: 2
		} } },
		children: [
			/* @__PURE__ */ s(P, {
				sx: {
					px: 2,
					py: 1.5,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ s(d, {
					variant: "subtitle2",
					sx: { fontWeight: 600 },
					children: ["Notifications ", l > 0 ? `(${l})` : ""]
				}), /* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						gap: .5
					},
					children: [t && l > 0 ? /* @__PURE__ */ o(M, {
						size: "small",
						variant: "text",
						onClick: t,
						children: "Mark all read"
					}) : null, n && e.length > 0 ? /* @__PURE__ */ o(M, {
						size: "small",
						variant: "text",
						onClick: n,
						children: "Clear"
					}) : null]
				})]
			}),
			/* @__PURE__ */ o(Z, {}),
			e.length === 0 ? /* @__PURE__ */ o(P, {
				sx: {
					p: 3,
					textAlign: "center"
				},
				children: /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					children: r
				})
			}) : /* @__PURE__ */ o(P, {
				sx: {
					maxHeight: 340,
					overflowY: "auto"
				},
				children: e.map((t, n) => /* @__PURE__ */ s(p, { children: [/* @__PURE__ */ s(P, {
					onClick: () => {
						t.onClick?.(), c(null);
					},
					sx: {
						px: 2,
						py: 1.5,
						cursor: t.onClick ? "pointer" : "default",
						bgcolor: t.unread ? "action.hover" : "transparent",
						"&:hover": t.onClick ? { bgcolor: "action.selected" } : void 0,
						display: "flex",
						gap: 1.25,
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ o(P, { sx: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						mt: .75,
						flexShrink: 0,
						bgcolor: t.unread ? "primary.main" : "transparent"
					} }), /* @__PURE__ */ s(P, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ s(P, {
							sx: {
								display: "flex",
								justifyContent: "space-between",
								gap: 1
							},
							children: [/* @__PURE__ */ o(d, {
								variant: "body2",
								sx: { fontWeight: 600 },
								children: t.title
							}), /* @__PURE__ */ o(d, {
								variant: "caption",
								color: "text.secondary",
								children: t.timestamp
							})]
						}), /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							sx: {
								display: "block",
								mt: .25
							},
							children: t.message
						})]
					})]
				}), n < e.length - 1 ? /* @__PURE__ */ o(Z, {}) : null] }, t.id))
			})
		]
	})] });
}
// src/components/NumberInput.tsx
function Wr({ label: e, name: t, placeholder: n, value: r, defaultValue: i, min: a, max: s, step: c = 1, onChange: l, error: u, helperText: d, required: f = !1, disabled: p = !1, fullWidth: m = !0 }) {
	return /* @__PURE__ */ o(T, {
		label: e,
		name: t,
		type: "number",
		placeholder: n,
		value: r ?? "",
		defaultValue: r === void 0 ? i : void 0,
		onChange: (e) => {
			let t = e.target.value;
			if (t === "") {
				l?.(void 0);
				return;
			}
			let n = Number(t);
			Number.isNaN(n) || l?.(n);
		},
		error: !!u,
		helperText: u ?? d,
		required: f,
		disabled: p,
		fullWidth: m,
		size: "small",
		slotProps: { htmlInput: {
			min: a,
			max: s,
			step: c
		} }
	});
}
// src/components/Pagination.tsx
function Gr({ page: e, totalPages: t, onChange: n, size: r = "md" }) {
	return /* @__PURE__ */ o(kt, {
		page: e,
		count: t,
		onChange: (e, t) => n(t),
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		shape: "rounded"
	});
}
// src/components/PasswordInput.tsx
function Kr({ label: e = "Password", name: t, placeholder: n, value: r, defaultValue: i, onChange: a, error: s, helperText: c, required: l = !1, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(!1);
	return /* @__PURE__ */ o(T, {
		label: e,
		name: t,
		type: f ? "text" : "password",
		placeholder: n,
		value: r,
		defaultValue: i,
		onChange: (e) => a?.(e.target.value),
		error: !!s,
		helperText: s ?? c,
		required: l,
		disabled: u,
		fullWidth: d,
		size: "small",
		slotProps: { input: { endAdornment: /* @__PURE__ */ o(rt, {
			position: "end",
			children: /* @__PURE__ */ o(Ue, {
				"aria-label": f ? "Hide password" : "Show password",
				onClick: () => p((e) => !e),
				edge: "end",
				size: "small",
				disabled: u,
				children: /* @__PURE__ */ o(Yt, { off: f })
			})
		}) } }
	});
}
// src/components/Popover.tsx
var qr = {
	"bottom-start": {
		anchor: {
			vertical: "bottom",
			horizontal: "left"
		},
		transform: {
			vertical: "top",
			horizontal: "left"
		}
	},
	bottom: {
		anchor: {
			vertical: "bottom",
			horizontal: "center"
		},
		transform: {
			vertical: "top",
			horizontal: "center"
		}
	},
	"bottom-end": {
		anchor: {
			vertical: "bottom",
			horizontal: "right"
		},
		transform: {
			vertical: "top",
			horizontal: "right"
		}
	},
	top: {
		anchor: {
			vertical: "top",
			horizontal: "center"
		},
		transform: {
			vertical: "bottom",
			horizontal: "center"
		}
	}
};
function Jr({ trigger: e, children: t, placement: n = "bottom-start" }) {
	let [r, i] = x(null), c = qr[n];
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(P, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => i(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(Ot, {
		open: !!r,
		anchorEl: r,
		onClose: () => i(null),
		anchorOrigin: c.anchor,
		transformOrigin: c.transform,
		children: /* @__PURE__ */ o(P, {
			sx: {
				p: 2,
				minWidth: 220
			},
			children: t
		})
	})] });
}
// src/components/ProfileMenu.tsx
var Yr = {
	online: "#16A34A",
	away: "#D97706",
	busy: "#DC2626",
	offline: "#94A3B8"
};
function Xr({ name: e, email: t, role: n, avatarSrc: r, status: i = "online", compact: c = !1, items: l }) {
	let [u, f] = x(null), m = !!u;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s(P, {
		component: "button",
		type: "button",
		"aria-haspopup": "menu",
		"aria-expanded": m,
		onClick: (e) => f(e.currentTarget),
		sx: {
			display: "inline-flex",
			alignItems: "center",
			gap: 1.25,
			px: c ? .75 : 1.25,
			py: .5,
			borderRadius: 999,
			border: 1,
			borderColor: "divider",
			bgcolor: "background.paper",
			color: "text.primary",
			cursor: "pointer",
			"&:hover": { bgcolor: "action.hover" }
		},
		children: [
			/* @__PURE__ */ s(P, {
				sx: {
					position: "relative",
					display: "inline-flex"
				},
				children: [/* @__PURE__ */ o(cn, {
					name: e,
					src: r,
					size: "sm"
				}), /* @__PURE__ */ o(P, { sx: {
					position: "absolute",
					right: -1,
					bottom: -1,
					width: 10,
					height: 10,
					borderRadius: "50%",
					bgcolor: Yr[i],
					border: "2px solid",
					borderColor: "background.paper"
				} })]
			}),
			c ? null : /* @__PURE__ */ s(P, {
				sx: {
					display: {
						xs: "none",
						sm: "flex"
					},
					flexDirection: "column",
					alignItems: "flex-start",
					textAlign: "left",
					lineHeight: 1.2
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 600 },
					children: e
				}), n ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					children: n
				}) : null]
			}),
			/* @__PURE__ */ o(Xt, {})
		]
	}), /* @__PURE__ */ s(it, {
		anchorEl: u,
		open: m,
		onClose: () => f(null),
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "right"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "right"
		},
		slotProps: { paper: { sx: {
			minWidth: 240,
			mt: 1,
			borderRadius: 2
		} } },
		children: [
			/* @__PURE__ */ s(P, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: e
					}), n ? /* @__PURE__ */ o(O, {
						label: n,
						size: "small",
						color: "primary"
					}) : null]
				}), t ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						display: "block",
						mt: .25
					},
					children: t
				}) : null]
			}),
			/* @__PURE__ */ o(Z, {}),
			l.map((e, t) => /* @__PURE__ */ s(p, { children: [e.dividerBefore ? /* @__PURE__ */ o(Z, {}) : null, /* @__PURE__ */ s(at, {
				disabled: e.disabled,
				onClick: () => {
					f(null), e.onClick();
				},
				sx: {
					py: 1,
					px: 2,
					display: "flex",
					justifyContent: "space-between",
					gap: 2,
					color: e.tone === "danger" ? "error.main" : void 0
				},
				children: [/* @__PURE__ */ s(P, { children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 500 },
					children: e.label
				}), e.description ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { display: "block" },
					children: e.description
				}) : null] }), e.badge ? /* @__PURE__ */ o(O, {
					label: e.badge,
					size: "small"
				}) : null]
			})] }, `${e.label}-${t}`))
		]
	})] });
}
// src/components/Progress.tsx
function Zr({ value: e, label: t, showValue: n = !0, tone: r = "primary" }) {
	let i = Math.max(0, Math.min(100, e));
	return /* @__PURE__ */ s(P, {
		sx: { width: "100%" },
		children: [t || n ? /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				mb: .75
			},
			children: [t ? /* @__PURE__ */ o(d, {
				variant: "body2",
				sx: { fontWeight: 500 },
				children: t
			}) : /* @__PURE__ */ o("span", {}), n ? /* @__PURE__ */ s(d, {
				variant: "caption",
				color: "text.secondary",
				children: [Math.round(i), "%"]
			}) : null]
		}) : null, /* @__PURE__ */ o(At, {
			variant: "determinate",
			value: i,
			color: r,
			sx: {
				height: 8,
				borderRadius: 999
			}
		})]
	});
}
// src/components/RadioGroup.tsx
function Qr({ label: e, name: t, options: n, value: r, defaultValue: i, direction: a = "column", onChange: c, error: l, disabled: u = !1 }) {
	return /* @__PURE__ */ s(xt, {
		error: !!l,
		disabled: u,
		children: [
			e ? /* @__PURE__ */ o(jt, { children: e }) : null,
			/* @__PURE__ */ o(Nt, {
				name: t,
				value: r,
				defaultValue: i,
				row: a === "row",
				onChange: (e, t) => c?.(t),
				children: n.map((e) => /* @__PURE__ */ o(Je, {
					value: e.value,
					disabled: u || e.disabled,
					control: /* @__PURE__ */ o(Mt, { size: "small" }),
					label: e.description ? /* @__PURE__ */ s("div", { children: [/* @__PURE__ */ o(d, {
						variant: "body2",
						sx: { fontWeight: 500 },
						children: e.label
					}), /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: e.description
					})] }) : e.label
				}, e.value))
			}),
			l ? /* @__PURE__ */ o(St, { children: l }) : null
		]
	});
}
// src/components/RadialGauge.tsx
var $r = {
	sm: 140,
	md: 184,
	lg: 228
};
function ei({ value: e, min: t = 0, max: n = 100, label: r, subtitle: i, actions: a, variant: c = "semi", size: l = "md", thickness: u = 14, tone: f = "auto", valueFormatter: p, showMinMax: m = !1, framed: h = !1 }) {
	let g = ee(), _ = $r[l], v = n - t || 1, y = Math.max(t, Math.min(n, e)), b = (y - t) / v, x = Dn(g, { tone: f === "auto" ? b >= .7 ? "success" : b >= .4 ? "warning" : "error" : f }), S = g.palette.mode === "dark" ? A(g.palette.common.white, .1) : A(g.palette.common.black, .08), C = c === "semi", w = C ? -90 : 0, T = C ? 180 : 360, E = w + T, D = w + b * T, O = _ / 2 - u / 2 - 6, k = _ / 2, j = C ? _ / 2 + 8 : _ / 2, M = C ? Math.round(_ * .62) : _, N = In(k, j, O, w, E), F = b > .002 ? In(k, j, O, w, D) : "", I = p ? p(y) : n === 100 && t === 0 ? `${Math.round(y)}%` : y.toLocaleString(), L = /* @__PURE__ */ s(P, {
		sx: {
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			textAlign: "center",
			userSelect: "none"
		},
		children: [
			/* @__PURE__ */ s(P, {
				sx: {
					position: "relative",
					width: _,
					height: M
				},
				children: [/* @__PURE__ */ s("svg", {
					width: _,
					height: M,
					viewBox: `0 0 ${_} ${M}`,
					role: "img",
					"aria-label": r ? `${r}: ${I}` : `Gauge: ${I}`,
					style: {
						display: "block",
						overflow: "visible"
					},
					children: [/* @__PURE__ */ o("path", {
						d: N,
						fill: "none",
						stroke: S,
						strokeWidth: u,
						strokeLinecap: "round"
					}), F ? /* @__PURE__ */ o("path", {
						d: F,
						fill: "none",
						stroke: x,
						strokeWidth: u,
						strokeLinecap: "round",
						style: { transition: "all 250ms ease" }
					}) : null]
				}), /* @__PURE__ */ s(P, {
					sx: {
						position: "absolute",
						inset: 0,
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: C ? "flex-end" : "center",
						pb: C ? .5 : 0,
						pointerEvents: "none"
					},
					children: [/* @__PURE__ */ o(d, {
						variant: l === "sm" ? "h6" : "h4",
						sx: {
							fontWeight: 700,
							fontVariantNumeric: "tabular-nums",
							lineHeight: 1.1
						},
						children: I
					}), !h && r ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							fontWeight: 500,
							mt: .25
						},
						children: r
					}) : null]
				})]
			}),
			m ? /* @__PURE__ */ s(P, {
				sx: {
					width: _ - 12,
					display: "flex",
					justifyContent: "space-between",
					mt: .5
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: p ? p(t) : t
				}), /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: p ? p(n) : n
				})]
			}) : null,
			!h && i ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				sx: { mt: .5 },
				children: i
			}) : null
		]
	});
	return h ? /* @__PURE__ */ o(Sn, {
		title: r,
		subtitle: i,
		actions: a,
		framed: !0,
		children: L
	}) : L;
}
// src/components/Rating.tsx
var ti = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function ni({ label: e, value: t, defaultValue: n = 0, max: r = 5, readOnly: i = !1, size: a = "md", onChange: c }) {
	let [l, u] = x(n);
	return /* @__PURE__ */ s(P, {
		sx: {
			display: "inline-flex",
			flexDirection: "column",
			gap: .5
		},
		children: [e ? /* @__PURE__ */ o(d, {
			variant: "body2",
			sx: { fontWeight: 500 },
			children: e
		}) : null, /* @__PURE__ */ o(Pt, {
			value: t === void 0 ? l : t,
			max: r,
			readOnly: i,
			size: ti[a],
			onChange: (e, n) => {
				let r = n ?? 0;
				t === void 0 && u(r), c?.(r);
			}
		})]
	});
}
// src/components/Section.tsx
var ri = {
	sm: 4,
	md: 7,
	lg: 10
}, ii = {
	default: "background.default",
	subtle: "action.hover",
	paper: "background.paper"
};
function ai({ id: e, children: t, surface: n = "default", spacing: r = "md" }) {
	return /* @__PURE__ */ o(P, {
		id: e,
		component: "section",
		sx: {
			width: "100%",
			py: ri[r],
			bgcolor: ii[n]
		},
		children: t
	});
}
// src/components/SegmentedControl.tsx
function oi({ options: e, value: t, defaultValue: n, size: r = "md", onChange: i }) {
	let [a, s] = x(n ?? e[0]?.value ?? "");
	return /* @__PURE__ */ o(It, {
		exclusive: !0,
		value: t === void 0 ? a : t,
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		onChange: (e, n) => {
			n !== null && (t === void 0 && s(n), i?.(n));
		},
		children: e.map((e) => /* @__PURE__ */ o(Ft, {
			value: e.value,
			disabled: e.disabled,
			sx: {
				textTransform: "none",
				fontWeight: 500,
				px: 2
			},
			children: e.label
		}, e.value))
	});
}
// src/components/Select.tsx
function si({ label: e, name: t, options: n, value: r, defaultValue: i = "", placeholder: a, onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i);
	return /* @__PURE__ */ s(xt, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(Ct, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ s(wt, {
				labelId: e ? p : void 0,
				label: e,
				name: t,
				value: r === void 0 ? m : r,
				displayEmpty: !!a,
				onChange: (e) => {
					let t = String(e.target.value);
					r === void 0 && h(t), c?.(t);
				},
				children: [a ? /* @__PURE__ */ o(at, {
					value: "",
					disabled: !0,
					children: a
				}) : null, n.map((e) => /* @__PURE__ */ o(at, {
					value: e.value,
					children: e.label
				}, e.value))]
			}),
			l || u ? /* @__PURE__ */ o(St, { children: l ?? u }) : null
		]
	});
}
// src/components/Sidebar.tsx
var ci = {
	sm: 220,
	md: 256,
	lg: 296
}, li = {
	primary: "primary",
	neutral: "default",
	success: "success",
	warning: "warning",
	error: "error"
};
function ui(e) {
	return e ? typeof e == "string" ? /* @__PURE__ */ o(bn, {
		name: e,
		size: "sm"
	}) : e : null;
}
function di({ sections: e, variant: t = "default", activeVariant: n = "soft", width: r = "md", bordered: i = !0, collapsible: c = !1, collapsed: l, defaultCollapsed: u = !1, onCollapsedChange: f, header: m, collapsedHeader: h, footer: g }) {
	let [_, v] = x(u), y = l === void 0 ? _ : l, [b, S] = x(() => {
		let t = {};
		return e.forEach((e) => {
			e.items.forEach((e) => {
				if (e.children?.length) {
					let n = e.children.some((e) => e.active);
					(e.defaultOpen || n) && (t[e.label] = !0);
				}
			});
		}), t;
	});
	function C() {
		let e = !y;
		l === void 0 && v(e), f?.(e);
	}
	function w(e) {
		S((t) => ({
			...t,
			[e]: !t[e]
		}));
	}
	let T = t === "compact", E = t === "floating", D = t === "tinted", k = y ? 74 : ci[r];
	function j(e) {
		return e ? n === "bar" ? (e) => ({
			bgcolor: A(e.palette.primary.main, .08),
			color: "primary.main",
			boxShadow: `inset 3px 0 0 ${e.palette.primary.main}`,
			borderRadius: "0 8px 8px 0",
			"&:hover": { bgcolor: A(e.palette.primary.main, .13) },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		}) : n === "subtle" ? {
			bgcolor: "action.selected",
			color: "text.primary",
			"&:hover": { bgcolor: "action.selected" },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		} : n === "pill" ? {
			bgcolor: "primary.main",
			color: "primary.contrastText",
			"&:hover": { bgcolor: "primary.dark" },
			"& .MuiListItemIcon-root": { color: "primary.contrastText" }
		} : (e) => ({
			bgcolor: A(e.palette.primary.main, .1),
			color: "primary.main",
			"&:hover": { bgcolor: A(e.palette.primary.main, .16) },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		}) : { "&:hover": { bgcolor: "action.hover" } };
	}
	return /* @__PURE__ */ s(P, {
		component: "aside",
		sx: (e) => ({
			width: {
				xs: "100%",
				md: k
			},
			flexShrink: 0,
			transition: "width 180ms ease",
			bgcolor: D ? A(e.palette.text.primary, .025) : "background.paper",
			borderStyle: "solid",
			borderColor: A(e.palette.divider, .8),
			borderWidth: 0,
			borderTopWidth: i && E ? "1px" : 0,
			borderLeftWidth: i && E ? "1px" : 0,
			borderRightWidth: i ? E ? "1px" : {
				xs: 0,
				md: "1px"
			} : 0,
			borderBottomWidth: i ? E ? "1px" : {
				xs: "1px",
				md: 0
			} : 0,
			borderRadius: E ? 3 : 0,
			m: E ? {
				xs: 1,
				md: 2
			} : 0,
			boxShadow: E ? e.shadows[1] : "none",
			display: "flex",
			flexDirection: "column",
			minHeight: { md: E ? "calc(100% - 32px)" : "100%" },
			overflow: "hidden"
		}),
		children: [
			m || h || c ? /* @__PURE__ */ s(P, {
				sx: {
					px: y ? 1.25 : 2,
					py: T ? 1.25 : 1.75,
					display: "flex",
					alignItems: "center",
					justifyContent: y ? "center" : "space-between",
					gap: 1
				},
				children: [y ? h ? /* @__PURE__ */ o(P, { children: h }) : null : m ? /* @__PURE__ */ o(P, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: m
				}) : /* @__PURE__ */ o("span", {}), c ? /* @__PURE__ */ o(bt, {
					title: y ? "Expand sidebar" : "Collapse sidebar",
					placement: "right",
					children: /* @__PURE__ */ o(Ue, {
						"aria-label": y ? "Expand sidebar" : "Collapse sidebar",
						size: "small",
						onClick: C,
						sx: {
							color: "text.secondary",
							borderRadius: 1.5,
							"&:hover": {
								bgcolor: "action.hover",
								color: "text.primary"
							}
						},
						children: o(y ? U : H, { fontSize: "small" })
					})
				}) : null]
			}) : null,
			/* @__PURE__ */ o(P, {
				sx: {
					px: y || T ? 1 : 1.5,
					pb: 2,
					pt: .5,
					flex: 1,
					display: "flex",
					flexDirection: "column",
					gap: T ? 1.5 : 2.25,
					overflowY: "auto"
				},
				children: e.map((e, t) => /* @__PURE__ */ s(P, { children: [e.title && !y ? /* @__PURE__ */ o(d, {
					variant: "overline",
					color: "text.secondary",
					sx: {
						px: 1.5,
						fontSize: "0.6875rem",
						fontWeight: 600,
						display: "block",
						mb: .5,
						letterSpacing: "0.08em",
						opacity: .8
					},
					children: e.title
				}) : null, /* @__PURE__ */ o(ht, {
					disablePadding: !0,
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: .35
					},
					children: e.items.map((e) => {
						let t = !!e.children?.length, r = !!b[e.label], i = ui(e.icon), c = /* @__PURE__ */ s(vt, {
							component: e.href && !t ? "a" : "button",
							href: e.href && !t ? e.href : void 0,
							disabled: e.disabled,
							selected: e.active,
							onClick: () => {
								t ? (y && C(), w(e.label)) : e.onClick?.();
							},
							sx: {
								borderRadius: 2,
								py: T ? .6 : .85,
								px: y ? 1 : 1.5,
								justifyContent: y ? "center" : "flex-start",
								width: "100%",
								textAlign: "left",
								color: "text.secondary",
								...j(e.active)
							},
							children: [i ? /* @__PURE__ */ o(Lt, {
								sx: {
									minWidth: y ? 0 : 32,
									color: e.active ? "inherit" : "text.secondary",
									justifyContent: "center"
								},
								children: i
							}) : null, y ? null : /* @__PURE__ */ s(a, { children: [
								/* @__PURE__ */ o(yt, {
									primary: e.label,
									slotProps: { primary: {
										variant: "body2",
										noWrap: !0,
										sx: { fontWeight: e.active ? 600 : 500 }
									} }
								}),
								e.badge === void 0 ? null : /* @__PURE__ */ o(O, {
									label: e.badge,
									size: "small",
									color: e.active && n === "pill" ? "default" : li[e.badgeTone ?? "primary"],
									sx: e.active && n === "pill" ? {
										bgcolor: "rgba(255,255,255,0.22)",
										color: "inherit"
									} : {
										height: 20,
										fontSize: "0.7rem"
									}
								}),
								t ? o(r ? W : V, { fontSize: "small" }) : null
							] })]
						});
						return /* @__PURE__ */ s(p, { children: [y ? /* @__PURE__ */ o(bt, {
							title: e.label,
							placement: "right",
							arrow: !0,
							children: /* @__PURE__ */ o("span", { children: c })
						}) : c, t && !y ? /* @__PURE__ */ o(tt, {
							in: r,
							timeout: "auto",
							unmountOnExit: !0,
							children: /* @__PURE__ */ o(ht, {
								disablePadding: !0,
								sx: {
									pl: i ? 4 : 2,
									pt: .25,
									display: "flex",
									flexDirection: "column",
									gap: .25
								},
								children: e.children?.map((e) => /* @__PURE__ */ s(vt, {
									component: e.href ? "a" : "button",
									href: e.href,
									disabled: e.disabled,
									selected: e.active,
									onClick: e.onClick,
									sx: {
										borderRadius: 1.5,
										py: .5,
										px: 1.25,
										color: "text.secondary",
										...j(e.active)
									},
									children: [/* @__PURE__ */ o(yt, {
										primary: e.label,
										slotProps: { primary: {
											variant: "body2",
											noWrap: !0,
											sx: {
												fontSize: "0.8125rem",
												fontWeight: e.active ? 600 : 400
											}
										} }
									}), e.badge === void 0 ? null : /* @__PURE__ */ o(O, {
										label: e.badge,
										size: "small",
										color: li[e.badgeTone ?? "neutral"],
										sx: {
											height: 20,
											fontSize: "0.7rem"
										}
									})]
								}, `${e.href ?? ""}-${e.label}`))
							})
						}) : null] }, `${e.href ?? ""}-${e.label}`);
					})
				})] }, `${e.title ?? "group"}-${t}`))
			}),
			g && !y ? /* @__PURE__ */ o(P, {
				sx: (e) => ({
					p: T ? 1.5 : 2,
					borderStyle: "solid",
					borderWidth: 0,
					borderTopWidth: "1px",
					borderColor: A(e.palette.divider, .7)
				}),
				children: g
			}) : null
		]
	});
}
// src/components/Sparkline.tsx
function fi({ data: e, labels: t, variant: n = "area", curve: r = "smooth", tone: i = "primary", color: c, height: l = 44, width: u = "100%", strokeWidth: f = 2, showEndDot: p = !0, showMinMax: m = !1, referenceValue: h, valueFormatter: g, interactive: _ = !0, ariaLabel: y = "Sparkline trend chart" }) {
	let S = ee(), C = v(), w = b(null), T = Pn(w, 180), E = typeof u == "number" ? u : T, [D, O] = x(null), k = Dn(S, {
		tone: i,
		color: c
	});
	if (e.length === 0) return /* @__PURE__ */ o(P, {
		sx: {
			width: u,
			height: l,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			color: "text.disabled",
			fontSize: 12
		},
		children: "—"
	});
	let j = n === "bar" ? 2 : 5, M = Math.max(1, E - j * 2), N = Math.max(1, l - 10), F = h === void 0 ? e : [...e, h], I = n === "bar" ? Math.min(0, ...F) : Math.min(...F), L = Math.max(...F) - I || 1, R = (e) => 5 + N - (e - I) / L * N, z = e.map((t, n) => ({
		x: e.length === 1 ? j + M / 2 : j + n / (e.length - 1) * M,
		y: R(t)
	})), B = r === "smooth" ? jn(z) : An(z), V = z.length > 0 ? `${B} L ${z[z.length - 1].x.toFixed(2)} ${(5 + N).toFixed(2)} L ${z[0].x.toFixed(2)} ${(5 + N).toFixed(2)} Z` : "", H = 0, U = 0;
	e.forEach((t, n) => {
		t < e[H] && (H = n), t > e[U] && (U = n);
	});
	let W = (t) => {
		if (!_ || e.length === 0) return;
		let r = t.currentTarget.getBoundingClientRect(), i = t.clientX - r.left - j, a = Math.max(0, Math.min(1, i / M)), o = n === "bar" ? Math.min(e.length - 1, Math.floor(a * e.length)) : Math.round(a * (e.length - 1));
		O(o);
	}, G = M / e.length, te = Math.max(2, G * .68), K = R(Math.max(I, 0)), q = D !== null && D >= 0 && D < e.length ? n === "bar" ? {
		x: j + D * G + G / 2,
		y: R(e[D])
	} : z[D] : null;
	return /* @__PURE__ */ s(P, {
		ref: w,
		sx: {
			position: "relative",
			width: u,
			height: l,
			userSelect: "none"
		},
		children: [/* @__PURE__ */ s("svg", {
			width: E,
			height: l,
			viewBox: `0 0 ${E} ${l}`,
			role: "img",
			"aria-label": y,
			style: {
				display: "block",
				overflow: "visible"
			},
			onMouseMove: W,
			onMouseLeave: () => O(null),
			children: [
				/* @__PURE__ */ o("defs", { children: /* @__PURE__ */ s("linearGradient", {
					id: C,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ o("stop", {
						offset: "0%",
						stopColor: k,
						stopOpacity: .28
					}), /* @__PURE__ */ o("stop", {
						offset: "100%",
						stopColor: k,
						stopOpacity: .02
					})]
				}) }),
				h === void 0 ? null : /* @__PURE__ */ o("line", {
					x1: j,
					x2: j + M,
					y1: R(h),
					y2: R(h),
					stroke: S.palette.divider,
					strokeDasharray: "3 3",
					strokeWidth: 1
				}),
				n === "bar" ? e.map((e, t) => {
					let n = j + t * G + (G - te) / 2, r = R(e), i = Math.max(2, Math.abs(K - r)), a = e >= 0 ? r : K, s = D === t;
					return /* @__PURE__ */ o("rect", {
						x: n,
						y: a,
						width: te,
						height: i,
						rx: Math.min(3, te / 2),
						fill: k,
						fillOpacity: D === null ? .85 : s ? 1 : .35,
						style: { transition: "fill-opacity 120ms ease" }
					}, t);
				}) : /* @__PURE__ */ s(a, { children: [
					n === "area" && V ? /* @__PURE__ */ o("path", {
						d: V,
						fill: `url(#${C})`
					}) : null,
					B ? /* @__PURE__ */ o("path", {
						d: B,
						fill: "none",
						stroke: k,
						strokeWidth: f,
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}) : null,
					m && z.length > 2 ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("circle", {
						cx: z[H].x,
						cy: z[H].y,
						r: 2.5,
						fill: S.palette.error.main
					}), /* @__PURE__ */ o("circle", {
						cx: z[U].x,
						cy: z[U].y,
						r: 2.5,
						fill: S.palette.success.main
					})] }) : null,
					p && z.length > 0 && D === null ? /* @__PURE__ */ o("circle", {
						cx: z[z.length - 1].x,
						cy: z[z.length - 1].y,
						r: 3,
						fill: k,
						stroke: S.palette.background.paper,
						strokeWidth: 1.5
					}) : null
				] }),
				q ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("line", {
					x1: q.x,
					x2: q.x,
					y1: 5,
					y2: 5 + N,
					stroke: A(S.palette.text.secondary, .35),
					strokeWidth: 1,
					strokeDasharray: "2 2"
				}), n === "bar" ? null : /* @__PURE__ */ o("circle", {
					cx: q.x,
					cy: q.y,
					r: 4,
					fill: k,
					stroke: S.palette.background.paper,
					strokeWidth: 2
				})] }) : null
			]
		}), _ && D !== null && q ? /* @__PURE__ */ o(Y, {
			elevation: 2,
			sx: {
				position: "absolute",
				left: Math.max(4, Math.min(E - 4, q.x)),
				top: -8,
				transform: q.x > E * .7 ? "translate(-100%, -100%)" : "translate(-50%, -100%)",
				px: 1,
				py: .35,
				pointerEvents: "none",
				zIndex: 10,
				borderRadius: 1,
				border: 1,
				borderColor: "divider",
				whiteSpace: "nowrap"
			},
			children: /* @__PURE__ */ s(d, {
				variant: "caption",
				sx: {
					fontWeight: 700,
					fontVariantNumeric: "tabular-nums"
				},
				children: [t?.[D] ? `${t[D]}: ` : "", Nn(e[D], g)]
			})
		}) : null]
	});
}
// src/components/Slider.tsx
function pi({ label: e, value: t, defaultValue: n = 50, min: r = 0, max: i = 100, step: a = 1, showValue: c = !0, onChange: l, disabled: u = !1 }) {
	let [f, p] = x(n), m = t === void 0 ? f : t;
	return /* @__PURE__ */ s(P, {
		sx: { width: "100%" },
		children: [e || c ? /* @__PURE__ */ s(P, {
			sx: {
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				mb: .5
			},
			children: [e ? /* @__PURE__ */ o(d, {
				variant: "body2",
				sx: { fontWeight: 500 },
				children: e
			}) : /* @__PURE__ */ o("span", {}), c ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: m
			}) : null]
		}) : null, /* @__PURE__ */ o(Rt, {
			value: m,
			min: r,
			max: i,
			step: a,
			disabled: u,
			valueLabelDisplay: "auto",
			onChange: (e, n) => {
				let r = Array.isArray(n) ? n[0] : n;
				t === void 0 && p(r), l?.(r);
			}
		})]
	});
}
// src/components/Spinner.tsx
var mi = {
	sm: 18,
	md: 28,
	lg: 40
};
function hi({ size: e = "md", label: t }) {
	return /* @__PURE__ */ s(P, {
		role: "status",
		sx: {
			display: "inline-flex",
			alignItems: "center",
			gap: 1.5
		},
		children: [/* @__PURE__ */ o(N, {
			size: mi[e],
			color: "primary"
		}), t ? /* @__PURE__ */ o(d, {
			variant: "body2",
			color: "text.secondary",
			children: t
		}) : null]
	});
}
// src/components/StatCard.tsx
var gi = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
}, _i = {
	positive: "success",
	negative: "error",
	neutral: "primary"
};
function vi({ label: e, value: t, change: n, changeTone: r = "neutral", helperText: i, icon: a, sparkline: c, sparklineLabels: l, sparklineVariant: u = "area", sparklineTone: f, progress: p, progressLabel: m, footer: h }) {
	let g = typeof a == "string" ? /* @__PURE__ */ o(bn, {
		name: a,
		size: "sm",
		tone: "primary"
	}) : a, _ = r === "negative" ? "error" : r === "positive" ? "success" : "primary";
	return /* @__PURE__ */ o(Ve, {
		elevation: 0,
		children: /* @__PURE__ */ s(He, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 1
			},
			children: [
				/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1.5
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.secondary",
						sx: { fontWeight: 500 },
						children: e
					}), g ? /* @__PURE__ */ o(P, {
						sx: (e) => ({
							width: 32,
							height: 32,
							borderRadius: 1.5,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							bgcolor: A(e.palette.primary.main, .1),
							flexShrink: 0
						}),
						children: g
					}) : null]
				}),
				/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						alignItems: "baseline",
						gap: 1.5,
						flexWrap: "wrap"
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "h4",
						sx: {
							fontWeight: 700,
							fontVariantNumeric: "tabular-nums"
						},
						children: t
					}), n ? /* @__PURE__ */ o(d, {
						variant: "caption",
						sx: {
							fontWeight: 600,
							fontVariantNumeric: "tabular-nums",
							color: gi[r]
						},
						children: n
					}) : null]
				}),
				i ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					children: i
				}) : null,
				c && c.length > 0 ? /* @__PURE__ */ o(P, {
					sx: { mt: .5 },
					children: /* @__PURE__ */ o(fi, {
						data: c,
						labels: l,
						variant: u,
						tone: f ?? _i[r],
						height: 40,
						ariaLabel: `${e} trend`
					})
				}) : null,
				p === void 0 ? null : /* @__PURE__ */ o(P, {
					sx: { mt: .5 },
					children: /* @__PURE__ */ o(Zr, {
						value: p,
						label: m,
						showValue: !0,
						tone: _
					})
				}),
				h ? /* @__PURE__ */ o(P, {
					sx: {
						pt: 1,
						mt: .25,
						borderTop: 1,
						borderColor: "divider"
					},
					children: h
				}) : null
			]
		})
	});
}
// src/components/Stepper.tsx
function yi({ steps: e, activeStep: t, orientation: n = "horizontal" }) {
	return /* @__PURE__ */ o(Vt, {
		activeStep: t,
		orientation: n,
		children: e.map((e, t) => /* @__PURE__ */ o(zt, { children: /* @__PURE__ */ o(Bt, {
			optional: e.description ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: e.description
			}) : void 0,
			children: e.label
		}) }, `${e.label}-${t}`))
	});
}
// src/components/Switch.tsx
function bi({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(Je, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(Ht, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/Tabs.tsx
function xi({ items: e, value: t, defaultValue: n, onChange: r }) {
	let i = e[0]?.value ?? "", [a, c] = x(n ?? i), l = t === void 0 ? a : t, u = e.find((e) => e.value === l);
	return /* @__PURE__ */ s(P, { children: [/* @__PURE__ */ o(Wt, {
		value: l,
		onChange: (e, n) => {
			t === void 0 && c(n), r?.(n);
		},
		sx: {
			borderBottom: 1,
			borderColor: "divider"
		},
		children: e.map((e) => /* @__PURE__ */ o(Ut, {
			value: e.value,
			label: e.label,
			disabled: e.disabled
		}, e.value))
	}), u?.content === void 0 ? null : /* @__PURE__ */ o(P, {
		sx: { pt: 2 },
		children: u.content
	})] });
}
// src/components/TagInput.tsx
function Si({ label: e, value: t, defaultValue: n = [], placeholder: r = "Type and press Enter...", maxTags: i, onChange: a, error: c, helperText: l, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(n), [m, h] = x(""), g = t === void 0 ? f : t;
	function _(e) {
		t === void 0 && p(e), a?.(e);
	}
	function v(e) {
		let t = e.trim();
		t && (g.includes(t) ? h("") : i !== void 0 && g.length >= i || (_([...g, t]), h("")));
	}
	return /* @__PURE__ */ s(P, {
		sx: {
			width: d ? "100%" : "auto",
			display: "flex",
			flexDirection: "column",
			gap: 1
		},
		children: [/* @__PURE__ */ o(T, {
			label: e,
			value: m,
			placeholder: r,
			disabled: u || i !== void 0 && g.length >= i,
			fullWidth: d,
			size: "small",
			error: !!c,
			helperText: c ?? l,
			onChange: (e) => h(e.target.value),
			onKeyDown: (e) => {
				e.key === "Enter" || e.key === "," ? (e.preventDefault(), v(m)) : e.key === "Backspace" && m === "" && g.length > 0 && _(g.slice(0, -1));
			}
		}), g.length > 0 ? /* @__PURE__ */ o(P, {
			sx: {
				display: "flex",
				flexWrap: "wrap",
				gap: .75
			},
			children: g.map((e) => /* @__PURE__ */ o(O, {
				label: e,
				size: "small",
				onDelete: u ? void 0 : () => _(g.filter((t) => t !== e))
			}, e))
		}) : null]
	});
}
// src/components/Textarea.tsx
function Ci({ label: e, name: t, placeholder: n, rows: r = 4, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(T, {
		multiline: !0,
		rows: r,
		label: e,
		name: t,
		placeholder: n,
		value: i,
		defaultValue: a,
		onChange: (e) => s?.(e.target.value),
		error: !!c,
		helperText: c ?? l,
		required: u,
		disabled: d,
		fullWidth: f,
		size: "small"
	});
}
// src/components/TimeInput.tsx
function wi({ label: e, name: t, value: n, defaultValue: r, onChange: i, error: a, helperText: s, required: c = !1, disabled: l = !1, fullWidth: u = !0 }) {
	return /* @__PURE__ */ o(T, {
		label: e,
		name: t,
		type: "time",
		value: n,
		defaultValue: r,
		onChange: (e) => i?.(e.target.value),
		error: !!a,
		helperText: a ?? s,
		required: c,
		disabled: l,
		fullWidth: u,
		size: "small",
		slotProps: { inputLabel: { shrink: !0 } }
	});
}
// src/components/Timeline.tsx
var Ti = {
	neutral: "text.disabled",
	primary: "primary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Ei({ items: e }) {
	return /* @__PURE__ */ o(P, {
		sx: {
			display: "flex",
			flexDirection: "column"
		},
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return /* @__PURE__ */ s(P, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [/* @__PURE__ */ s(P, {
					sx: {
						display: "flex",
						flexDirection: "column",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ o(P, { sx: {
						width: 12,
						height: 12,
						borderRadius: "50%",
						mt: .75,
						bgcolor: Ti[t.tone ?? "primary"],
						flexShrink: 0
					} }), r ? null : /* @__PURE__ */ o(P, { sx: {
						width: 2,
						flex: 1,
						minHeight: 28,
						bgcolor: "divider",
						my: .5
					} })]
				}), /* @__PURE__ */ s(P, {
					sx: {
						pb: r ? 0 : 2.5,
						flex: 1
					},
					children: [/* @__PURE__ */ s(P, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "baseline",
							gap: 2,
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ o(d, {
							variant: "subtitle2",
							sx: { fontWeight: 600 },
							children: t.title
						}), t.timestamp ? /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: t.timestamp
						}) : null]
					}), t.description ? /* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: .25 },
						children: t.description
					}) : null]
				})]
			}, t.id);
		})
	});
}
// src/components/Toast.tsx
var Di = {
	"bottom-right": {
		vertical: "bottom",
		horizontal: "right"
	},
	"bottom-left": {
		vertical: "bottom",
		horizontal: "left"
	},
	"top-right": {
		vertical: "top",
		horizontal: "right"
	},
	"top-left": {
		vertical: "top",
		horizontal: "left"
	},
	"top-center": {
		vertical: "top",
		horizontal: "center"
	},
	"bottom-center": {
		vertical: "bottom",
		horizontal: "center"
	}
};
function Oi({ open: e, message: t, title: n, tone: r = "info", variant: i = "filled", position: a = "bottom-right", durationMs: c = 4e3, onClose: l, actionLabel: u, onAction: d }) {
	return /* @__PURE__ */ o(Gt, {
		open: e,
		autoHideDuration: c,
		onClose: (e, t) => {
			t !== "clickaway" && l();
		},
		anchorOrigin: Di[a],
		children: /* @__PURE__ */ s(S, {
			severity: r,
			variant: i,
			onClose: l,
			sx: {
				minWidth: 280,
				boxShadow: 3
			},
			action: u && d ? /* @__PURE__ */ o(M, {
				color: "inherit",
				size: "small",
				onClick: d,
				children: u
			}) : void 0,
			children: [n ? /* @__PURE__ */ o(C, { children: n }) : null, t]
		})
	});
}
// src/components/ToastProvider.tsx
var ki = m(null), Ai = {
	"bottom-right": {
		bottom: 20,
		right: 20
	},
	"bottom-left": {
		bottom: 20,
		left: 20
	},
	"top-right": {
		top: 20,
		right: 20
	},
	"top-left": {
		top: 20,
		left: 20
	},
	"top-center": {
		top: 20,
		left: "50%",
		transform: "translateX(-50%)"
	},
	"bottom-center": {
		bottom: 20,
		left: "50%",
		transform: "translateX(-50%)"
	}
};
function ji({ children: e, position: t = "bottom-right", maxToasts: n = 4 }) {
	let r = g(ki), [i, c] = x([]), l = b(/* @__PURE__ */ new Map()), u = h((e) => {
		let t = l.current.get(e);
		t && (clearTimeout(t), l.current.delete(e)), c((t) => t.filter((t) => t.id !== e));
	}, []), d = h(() => {
		l.current.forEach((e) => clearTimeout(e)), l.current.clear(), c([]);
	}, []);
	_(() => {
		let e = l.current;
		return () => {
			e.forEach((e) => clearTimeout(e)), e.clear();
		};
	}, []);
	let f = h((e) => {
		let t = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, r = e.durationMs ?? 4e3;
		if (c((r) => [...r, {
			...e,
			id: t
		}].slice(-n)), r > 0) {
			let e = setTimeout(() => u(t), r);
			l.current.set(t, e);
		}
		return t;
	}, [u, n]), p = y(() => ({
		show: f,
		info: (e, t) => f({
			...t,
			message: e,
			tone: "info"
		}),
		success: (e, t) => f({
			...t,
			message: e,
			tone: "success"
		}),
		warning: (e, t) => f({
			...t,
			message: e,
			tone: "warning"
		}),
		error: (e, t) => f({
			...t,
			message: e,
			tone: "error"
		}),
		dismiss: u,
		clearAll: d
	}), [
		f,
		u,
		d
	]);
	return r ? /* @__PURE__ */ o(a, { children: e }) : /* @__PURE__ */ s(ki.Provider, {
		value: p,
		children: [e, i.length > 0 ? /* @__PURE__ */ o(P, {
			"aria-live": "polite",
			sx: {
				position: "fixed",
				zIndex: 1400,
				display: "flex",
				flexDirection: "column",
				gap: 1.25,
				width: {
					xs: "calc(100vw - 32px)",
					sm: 360
				},
				...Ai[t]
			},
			children: i.map((e) => /* @__PURE__ */ s(S, {
				severity: e.tone ?? "info",
				variant: e.variant ?? "filled",
				onClose: () => u(e.id),
				sx: { boxShadow: 4 },
				action: e.actionLabel && e.onAction ? /* @__PURE__ */ o(M, {
					color: "inherit",
					size: "small",
					onClick: () => {
						e.onAction?.(), u(e.id);
					},
					children: e.actionLabel
				}) : void 0,
				children: [e.title ? /* @__PURE__ */ o(C, { children: e.title }) : null, e.message]
			}, e.id))
		}) : null]
	});
}
function Mi() {
	let e = g(ki);
	if (!e) throw Error("useToast must be used inside ThemeProvider or ToastProvider.");
	return e;
}
// src/components/Tooltip.tsx
function Ni({ content: e, placement: t = "top", children: n }) {
	return /* @__PURE__ */ o(bt, {
		title: e,
		placement: t,
		arrow: !0,
		children: n
	});
}
// src/theme/presets.ts
function Pi(e) {
	return e;
}
var Fi = {
	ocean: {
		name: "ocean",
		colors: {
			primary: "#2563EB",
			primaryDarkMode: "#60A5FA",
			primaryHover: "#1D4ED8",
			primaryContrast: "#FFFFFF",
			secondary: "#0EA5E9",
			secondaryDarkMode: "#38BDF8",
			secondaryHover: "#0284C7",
			secondaryContrast: "#FFFFFF",
			backgroundLight: i.colors.neutral[50],
			surfaceLight: i.colors.neutral[0],
			backgroundDark: i.colors.neutral[950],
			surfaceDark: i.colors.neutral[900]
		},
		radius: "rounded"
	},
	emerald: {
		name: "emerald",
		colors: {
			primary: "#059669",
			primaryDarkMode: "#34D399",
			primaryHover: "#047857",
			primaryContrast: "#FFFFFF",
			secondary: "#0D9488",
			secondaryDarkMode: "#2DD4BF",
			secondaryHover: "#0F766E",
			secondaryContrast: "#FFFFFF",
			backgroundLight: "#F6FBF9",
			surfaceLight: "#FFFFFF",
			backgroundDark: "#04120E",
			surfaceDark: "#091E18"
		},
		radius: "rounded"
	},
	sunset: {
		name: "sunset",
		colors: {
			primary: "#EA580C",
			primaryDarkMode: "#FB923C",
			primaryHover: "#C2410C",
			primaryContrast: "#FFFFFF",
			secondary: "#E11D48",
			secondaryDarkMode: "#FB7185",
			secondaryHover: "#BE123C",
			secondaryContrast: "#FFFFFF",
			backgroundLight: "#FFFBF7",
			surfaceLight: "#FFFFFF",
			backgroundDark: "#140B07",
			surfaceDark: "#1F120C"
		},
		radius: "pill"
	},
	violet: {
		name: "violet",
		colors: {
			primary: "#7C3AED",
			primaryDarkMode: "#A78BFA",
			primaryHover: "#6D28D9",
			primaryContrast: "#FFFFFF",
			secondary: "#DB2777",
			secondaryDarkMode: "#F472B6",
			secondaryHover: "#BE185D",
			secondaryContrast: "#FFFFFF",
			backgroundLight: "#FAF8FF",
			surfaceLight: "#FFFFFF",
			backgroundDark: "#0E0919",
			surfaceDark: "#181129"
		},
		radius: "rounded"
	},
	slate: {
		name: "slate",
		colors: {
			primary: "#0F172A",
			primaryDarkMode: "#E2E8F0",
			primaryHover: "#1E293B",
			primaryContrast: "#FFFFFF",
			secondary: "#475569",
			secondaryDarkMode: "#94A3B8",
			secondaryHover: "#334155",
			secondaryContrast: "#FFFFFF",
			backgroundLight: "#F8FAFC",
			surfaceLight: "#FFFFFF",
			backgroundDark: "#020617",
			surfaceDark: "#0F172A"
		},
		radius: "sharp"
	}
}, Ii = {
	sharp: {
		base: 4,
		button: 6
	},
	rounded: {
		base: i.spacing.radii.md,
		button: i.spacing.radii.pill
	},
	pill: {
		base: i.spacing.radii.lg,
		button: i.spacing.radii.pill
	}
};
function Li(e = {}) {
	let { mode: t = "light", themeName: n = "ocean", themeConfig: r } = e, a = r ?? Fi[n], o = t === "dark", s = Ii[a.radius ?? "rounded"], c = { ...i.textVariants }, l = a.typography?.textVariants;
	if (l) for (let e of Object.keys(l)) {
		let t = l[e];
		t && (c[e] = {
			...c[e],
			...t
		});
	}
	let u = l ? {
		...i,
		textVariants: c
	} : i, d = a.fontFamily ?? a.typography?.fontFamily ?? i.typography.fontFamily.sans, f = o ? a.colors.primaryDarkMode ?? (n === "slate" ? i.colors.neutral[100] : a.colors.primary) : a.colors.primary, p = o && (a.colors.primaryDarkMode || n === "slate") ? i.colors.neutral[950] : a.colors.primaryContrast ?? "#FFFFFF", m = o ? a.colors.secondaryDarkMode ?? a.colors.secondary : a.colors.secondary;
	return j({
		tokens: u,
		projectTheme: a,
		spacing: i.spacing.unit,
		shape: { borderRadius: s.base },
		palette: {
			mode: t,
			primary: {
				main: f,
				dark: o ? f : a.colors.primaryHover ?? f,
				contrastText: p
			},
			secondary: {
				main: m,
				dark: o ? m : a.colors.secondaryHover ?? m,
				contrastText: o ? i.colors.neutral[950] : a.colors.secondaryContrast ?? "#FFFFFF"
			},
			success: { main: i.colors.semantic.success },
			warning: { main: i.colors.semantic.warning },
			error: { main: i.colors.semantic.error },
			info: { main: i.colors.semantic.info },
			background: {
				default: o ? a.colors.backgroundDark ?? i.colors.neutral[950] : a.colors.backgroundLight ?? i.colors.neutral[50],
				paper: o ? a.colors.surfaceDark ?? i.colors.neutral[900] : a.colors.surfaceLight ?? i.colors.neutral[0]
			},
			text: {
				primary: o ? i.colors.neutral[50] : i.colors.neutral[900],
				secondary: o ? i.colors.neutral[400] : i.colors.neutral[600]
			},
			divider: o ? i.colors.neutral[800] : i.colors.neutral[200]
		},
		typography: {
			fontFamily: d,
			h1: { fontWeight: i.typography.fontWeight.bold },
			h2: { fontWeight: i.typography.fontWeight.semibold },
			h3: { fontWeight: i.typography.fontWeight.semibold },
			h4: { fontWeight: i.typography.fontWeight.semibold },
			button: {
				fontWeight: i.typography.fontWeight.medium,
				textTransform: "none"
			}
		},
		components: {
			MuiButton: {
				defaultProps: { disableElevation: !0 },
				styleOverrides: { root: {
					borderRadius: s.button,
					paddingInline: i.spacing.scale[5]
				} }
			},
			MuiCard: { styleOverrides: { root: {
				borderRadius: s.base + 4,
				border: `1px solid ${o ? i.colors.neutral[800] : i.colors.neutral[200]}`,
				boxShadow: i.spacing.shadows.sm
			} } },
			MuiOutlinedInput: { styleOverrides: { root: { borderRadius: s.base } } }
		}
	});
}
var Ri = Li({ mode: "light" }), zi = Li({ mode: "dark" });
// src/theme/ThemeProvider.tsx
function Bi({ children: e, themeName: t = "ocean", themeConfig: n, mode: r = "light", enableCssBaseline: i = !1 }) {
	let a = y(() => Li({
		mode: r,
		themeName: t,
		themeConfig: n
	}), [
		r,
		t,
		n
	]);
	return /* @__PURE__ */ s(k, {
		theme: a,
		children: [i ? /* @__PURE__ */ o(Kt, {}) : null, /* @__PURE__ */ o(ji, { children: i ? /* @__PURE__ */ o(P, {
			sx: {
				minHeight: "100vh",
				display: "flex",
				flexDirection: "column",
				bgcolor: "background.default",
				color: "text.primary"
			},
			children: e
		}) : e })]
	});
}
// src/index.ts
var Vi = "0.1.3";
export { nn as Accordion, rn as Alert, an as Autocomplete, cn as Avatar, dn as AvatarGroup, mn as Badge, Bn as Banner, Rn as BarChart, Vn as Breadcrumbs, Q as Button, Un as Card, Wn as Checkbox, Gn as CodeBlock, Zn as ConfirmDialog, $n as Container, lr as DataTable, ur as DateInput, fr as Divider, pr as DonutChart, hr as Drawer, gr as DropdownMenu, xn as EmptyState, _r as ErrorBoundary, nr as ErrorState, vr as FileUpload, yr as FilterChips, br as Footer, Er as FormSection, Or as Grid, Cr as Heading, kr as HeatmapChart, bn as Icon, jr as IconButton, Nr as Image, Pr as Input, Fr as KeyValueList, Lr as LineChart, Ir as Link, Rr as List, rr as LoadingOverlay, Br as MetricBreakdown, Kn as Modal, Vr as MultiSelect, Hr as Navbar, Ur as NotificationMenu, Wr as NumberInput, Gr as Pagination, Kr as PasswordInput, Jr as Popover, Xr as ProfileMenu, Zr as Progress, ei as RadialGauge, Qr as RadioGroup, ni as Rating, ir as SearchInput, ai as Section, oi as SegmentedControl, si as Select, di as Sidebar, ar as Skeleton, pi as Slider, fi as Sparkline, hi as Spinner, Xn as Stack, vi as StatCard, yi as Stepper, Tr as Surface, bi as Switch, xi as Tabs, Si as TagInput, Sr as Text, Ci as Textarea, Bi as ThemeProvider, wi as TimeInput, Ei as Timeline, Oi as Toast, ji as ToastProvider, Ni as Tooltip, Vi as UI_COMPONENTS_VERSION, e as colorTokens, Li as createAppTheme, zi as darkTheme, $ as defaultDataTableLabels, or as defaultDataTablePaginationLabels, er as defaultErrorStateLabels, Pi as defineProjectTheme, _n as iconRegistry, Ri as lightTheme, t as spacingTokens, n as textVariantTokens, Fi as themePresets, i as tokens, r as typographyTokens, Mi as useToast };

//# sourceMappingURL=index.js.map