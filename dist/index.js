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
import ee from "@mui/material/Autocomplete";
import w from "@mui/material/TextField";
import T from "@mui/material/Avatar";
import te from "@mui/material/AvatarGroup";
import E from "@mui/material/Chip";
import { ThemeProvider as ne, alpha as D, createTheme as O } from "@mui/material/styles";
import k from "@mui/material/Button";
import re from "@mui/material/CircularProgress";
import A from "@mui/material/Box";
import j from "@mui/material/IconButton";
import ie from "@mui/material/Breadcrumbs";
import M from "@mui/material/Link";
import N from "@mui/material/Card";
import P from "@mui/material/CardActions";
import F from "@mui/material/CardContent";
import ae from "@mui/material/Checkbox";
import I from "@mui/material/FormControlLabel";
import L from "@mui/material/Paper";
import R from "@mui/material/Dialog";
import oe from "@mui/material/DialogActions";
import z from "@mui/material/DialogContent";
import se from "@mui/material/DialogTitle";
import ce from "@mui/material/Stack";
import le from "@mui/material/Container";
import { AddIcon as ue, BellIcon as B, CalendarIcon as V, CartIcon as de, ChartIcon as fe, CheckIcon as pe, ChevronDownIcon as me, ChevronLeftIcon as he, ChevronRightIcon as ge, ChevronUpIcon as _e, ClockIcon as ve, CloseIcon as ye, ColumnsIcon as be, CopyIcon as xe, DashboardIcon as Se, DeleteIcon as Ce, DownloadIcon as H, EditIcon as U, ErrorIcon as we, EyeIcon as Te, EyeOffIcon as W, FilterIcon as Ee, HeartIcon as G, HomeIcon as K, InfoIcon as De, InventoryIcon as Oe, LayersIcon as q, LockIcon as ke, LogoutIcon as Ae, MenuIcon as je, MoonIcon as Me, MoreVerticalIcon as Ne, OfferIcon as Pe, OrdersIcon as Fe, PaletteIcon as Ie, RefreshIcon as Le, SearchIcon as Re, SettingsIcon as ze, ShieldIcon as Be, ShoppingBagIcon as Ve, SparkleIcon as He, StarIcon as Ue, StorefrontIcon as We, SuccessIcon as Ge, SunIcon as Ke, TagIcon as qe, UploadIcon as Je, UserIcon as Ye, UsersIcon as Xe, WarningIcon as Ze } from "./icons/index.js";
import Qe from "@mui/material/Collapse";
import $e from "@mui/material/Backdrop";
import et from "@mui/material/InputAdornment";
import J from "@mui/material/Skeleton";
import tt from "@mui/material/Menu";
import Y from "@mui/material/MenuItem";
import nt from "@mui/material/Table";
import rt from "@mui/material/TableBody";
import X from "@mui/material/TableCell";
import it from "@mui/material/TableContainer";
import at from "@mui/material/TableHead";
import ot from "@mui/material/TablePagination";
import st from "@mui/material/TableRow";
import ct from "@mui/material/TableSortLabel";
import Z from "@mui/material/Divider";
import lt from "@mui/material/Drawer";
import ut from "@mui/material/List";
import dt from "@mui/material/ListItem";
import ft from "@mui/material/ListItemAvatar";
import pt from "@mui/material/ListItemButton";
import mt from "@mui/material/ListItemText";
import ht from "@mui/material/FormControl";
import gt from "@mui/material/FormHelperText";
import _t from "@mui/material/InputLabel";
import vt from "@mui/material/Select";
import yt from "@mui/material/AppBar";
import bt from "@mui/material/Toolbar";
import xt from "@mui/material/Badge";
import St from "@mui/material/Popover";
import Ct from "@mui/material/Pagination";
import wt from "@mui/material/LinearProgress";
import Tt from "@mui/material/FormLabel";
import Et from "@mui/material/Radio";
import Dt from "@mui/material/RadioGroup";
import Ot from "@mui/material/Rating";
import kt from "@mui/material/ToggleButton";
import At from "@mui/material/ToggleButtonGroup";
import jt from "@mui/material/ListItemIcon";
import Mt from "@mui/material/Tooltip";
import Nt from "@mui/material/Slider";
import Pt from "@mui/material/Step";
import Ft from "@mui/material/StepLabel";
import It from "@mui/material/Stepper";
import Lt from "@mui/material/Switch";
import Rt from "@mui/material/Tab";
import zt from "@mui/material/Tabs";
import Bt from "@mui/material/Snackbar";
import Vt from "@mui/material/CssBaseline";
// src/components/icons.tsx
function Ht() {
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
function Ut() {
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
function Wt({ off: e = !1 }) {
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
function Gt() {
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
function Kt() {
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
		children: [/* @__PURE__ */ o("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }), /* @__PURE__ */ o("path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" })]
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
function Yt() {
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
function Xt() {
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
function Zt({ items: e, allowMultiple: t = !1 }) {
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
			expandIcon: /* @__PURE__ */ o(Gt, {}),
			children: /* @__PURE__ */ o(d, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: e.title
			})
		}), /* @__PURE__ */ o(l, { children: e.content })]
	}, e.id)) });
}
// src/components/Alert.tsx
function Qt({ title: e, message: t, tone: n = "info", onClose: r }) {
	return /* @__PURE__ */ s(S, {
		severity: n,
		onClose: r,
		variant: "outlined",
		children: [e ? /* @__PURE__ */ o(C, { children: e }) : null, t]
	});
}
// src/components/Autocomplete.tsx
function $t({ label: e, options: t, value: n, defaultValue: r = "", placeholder: i = "Type to search...", onChange: a, error: s, helperText: c, disabled: l = !1, fullWidth: u = !0 }) {
	let [d, f] = x(r), p = n === void 0 ? d : n, m = t.find((e) => e.value === p) ?? null;
	return /* @__PURE__ */ o(ee, {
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
		renderInput: (t) => /* @__PURE__ */ o(w, {
			...t,
			label: e,
			placeholder: i,
			error: !!s,
			helperText: s ?? c
		})
	});
}
// src/components/Avatar.tsx
var en = {
	sm: 32,
	md: 40,
	lg: 56
};
function tn(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function nn({ name: e, src: t, size: n = "md" }) {
	let r = en[n];
	return /* @__PURE__ */ o(T, {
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
		children: tn(e)
	});
}
// src/components/AvatarGroup.tsx
var rn = {
	sm: 32,
	md: 40,
	lg: 52
};
function an(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function on({ avatars: e, max: t = 4, size: n = "md" }) {
	let r = rn[n];
	return /* @__PURE__ */ o(te, {
		max: t,
		sx: {
			justifyContent: "flex-end",
			"& .MuiAvatar-root": {
				width: r,
				height: r,
				fontSize: n === "sm" ? "0.75rem" : "0.875rem"
			}
		},
		children: e.map((e, t) => /* @__PURE__ */ o(T, {
			src: e.src,
			alt: e.name,
			sx: {
				bgcolor: "primary.main",
				color: "primary.contrastText"
			},
			children: an(e.name)
		}, `${e.name}-${t}`))
	});
}
// src/components/Badge.tsx
var sn = {
	neutral: "default",
	primary: "primary",
	success: "success",
	warning: "warning",
	error: "error",
	info: "info"
};
function cn(e, t) {
	switch (e) {
		case "primary": return {
			bgcolor: D(t.palette.mode === "dark" ? t.palette.primary.main : t.projectTheme?.colors.primary ?? t.palette.primary.main, .12),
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
function ln({ label: e, tone: t = "neutral", variant: n = "solid", size: r = "sm" }) {
	let i = n === "soft";
	return /* @__PURE__ */ o(E, {
		label: e,
		color: i ? "default" : sn[t],
		size: r === "sm" ? "small" : "medium",
		variant: n === "outlined" ? "outlined" : "filled",
		sx: i ? (e) => ({
			fontWeight: 600,
			...cn(t, e)
		}) : { fontWeight: 600 }
	});
}
// src/components/Button.tsx
var un = {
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
}, dn = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function Q({ children: e, variant: t = "primary", size: n = "md", fullWidth: r = !1, loading: i = !1, disabled: a = !1, type: s = "button", onClick: c }) {
	let l = un[t];
	return /* @__PURE__ */ o(k, {
		type: s,
		variant: l.variant,
		color: l.color,
		size: dn[n],
		fullWidth: r,
		disabled: a || i,
		onClick: c,
		startIcon: i ? /* @__PURE__ */ o(re, {
			size: 16,
			color: "inherit"
		}) : void 0,
		children: e
	});
}
// src/components/Banner.tsx
var fn = {
	primary: "primary.main",
	info: "info.main",
	warning: "warning.main"
};
function pn({ message: e, tone: t = "primary", actionLabel: n, onAction: r, onDismiss: i }) {
	return /* @__PURE__ */ s(A, {
		sx: {
			bgcolor: fn[t],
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
			i ? /* @__PURE__ */ o(j, {
				"aria-label": "Dismiss announcement",
				onClick: i,
				size: "small",
				sx: {
					color: "inherit",
					position: "absolute",
					right: 8
				},
				children: /* @__PURE__ */ o(Ut, {})
			}) : null
		]
	});
}
// src/components/Breadcrumbs.tsx
function mn({ items: e }) {
	return /* @__PURE__ */ o(ie, {
		"aria-label": "breadcrumb",
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return r || !t.href ? /* @__PURE__ */ o(d, {
				color: r ? "text.primary" : "text.secondary",
				variant: "body2",
				sx: { fontWeight: r ? 600 : 400 },
				children: t.label
			}, t.label + n) : /* @__PURE__ */ o(M, {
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
var hn = {
	sm: 2,
	md: 3,
	lg: 4
};
function gn({ title: e, subtitle: t, description: n, elevated: r = !1, padding: a = "md", actions: c, children: l }) {
	let u = hn[a];
	return /* @__PURE__ */ s(N, {
		elevation: r ? 3 : 0,
		sx: (e) => {
			let t = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return { boxShadow: r ? t.lg : t.sm };
		},
		children: [/* @__PURE__ */ s(F, {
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
				l ? /* @__PURE__ */ o(A, {
					sx: { mt: e || n ? 1 : 0 },
					children: l
				}) : null
			]
		}), c ? /* @__PURE__ */ o(P, {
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
function _n({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(I, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(ae, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/CodeBlock.tsx
function vn({ code: e, language: t, title: n, showCopy: r = !0 }) {
	let [a, c] = x(!1);
	async function l() {
		try {
			await navigator.clipboard.writeText(e), c(!0), setTimeout(() => c(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(L, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: [n || t || r ? /* @__PURE__ */ s(A, {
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
			}), r ? /* @__PURE__ */ o(k, {
				size: "small",
				variant: "text",
				onClick: l,
				children: a ? "Copied" : "Copy"
			}) : null]
		}) : null, /* @__PURE__ */ o(A, {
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
function yn({ open: e, onClose: t, title: n, description: r, size: i = "sm", actions: a, children: c }) {
	return /* @__PURE__ */ s(R, {
		open: e,
		onClose: t,
		maxWidth: i,
		fullWidth: !0,
		children: [
			n ? /* @__PURE__ */ o(se, { children: n }) : null,
			/* @__PURE__ */ s(z, {
				dividers: !!n,
				children: [r ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 2 },
					children: r
				}) : null, c]
			}),
			a ? /* @__PURE__ */ o(oe, { children: a }) : null
		]
	});
}
// src/components/Stack.tsx
var bn = {
	xs: .5,
	sm: 1,
	md: 2,
	lg: 3,
	xl: 4
}, xn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	stretch: "stretch"
}, Sn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	between: "space-between"
};
function Cn({ children: e, direction: t = "column", gap: n = "md", align: r = "stretch", justify: i = "start", wrap: a = !1 }) {
	return /* @__PURE__ */ o(ce, {
		direction: t,
		spacing: bn[n],
		sx: {
			alignItems: xn[r],
			justifyContent: Sn[i],
			flexWrap: a ? "wrap" : "nowrap"
		},
		children: e
	});
}
// src/components/ConfirmDialog.tsx
function wn({ open: e, onClose: t, onConfirm: n, title: r, message: i, confirmLabel: a = "Confirm", cancelLabel: c = "Cancel", tone: l = "primary", loading: u = !1 }) {
	return /* @__PURE__ */ o(yn, {
		open: e,
		onClose: t,
		title: r,
		size: "sm",
		actions: /* @__PURE__ */ s(Cn, {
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
var Tn = {
	none: 0,
	sm: 2,
	md: 4,
	lg: 6
};
function En({ children: e, maxWidth: t = "lg", padding: n = "md" }) {
	return /* @__PURE__ */ o(le, {
		maxWidth: t,
		sx: { py: Tn[n] },
		children: e
	});
}
// src/components/Icon.tsx
var Dn = {
	add: ue,
	bell: B,
	calendar: V,
	cart: de,
	chart: fe,
	check: pe,
	"chevron-down": me,
	"chevron-left": he,
	"chevron-right": ge,
	"chevron-up": _e,
	clock: ve,
	close: ye,
	columns: be,
	copy: xe,
	dashboard: Se,
	delete: Ce,
	download: H,
	edit: U,
	error: we,
	eye: Te,
	"eye-off": W,
	filter: Ee,
	heart: G,
	home: K,
	info: De,
	inventory: Oe,
	layers: q,
	lock: ke,
	logout: Ae,
	menu: je,
	moon: Me,
	"more-vertical": Ne,
	offer: Pe,
	orders: Fe,
	palette: Ie,
	refresh: Le,
	search: Re,
	settings: ze,
	shield: Be,
	"shopping-bag": Ve,
	sparkle: He,
	star: Ue,
	storefront: We,
	success: Ge,
	sun: Ke,
	tag: qe,
	upload: Je,
	user: Ye,
	users: Xe,
	warning: Ze
}, On = {
	xs: 14,
	sm: 18,
	md: 20,
	lg: 26
}, kn = {
	inherit: "inherit",
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function An({ name: e, icon: t, size: n = "md", tone: r = "inherit", label: i }) {
	let a = t ?? (e ? Dn[e] : null);
	return a ? /* @__PURE__ */ o(A, {
		component: "span",
		"aria-hidden": !i || void 0,
		"aria-label": i,
		sx: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			color: kn[r],
			lineHeight: 0,
			flexShrink: 0
		},
		children: /* @__PURE__ */ o(a, { sx: { fontSize: On[n] } })
	}) : null;
}
// src/components/EmptyState.tsx
function jn({ title: e, description: t, actionLabel: n, onAction: r, secondaryActionLabel: i, onSecondaryAction: a, icon: c = "inventory", compact: l = !1 }) {
	let u = typeof c == "string" ? /* @__PURE__ */ o(An, {
		name: c,
		size: "lg",
		tone: "primary"
	}) : c;
	return /* @__PURE__ */ s(A, {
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
			u ? /* @__PURE__ */ o(A, {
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
			n && r || i && a ? /* @__PURE__ */ s(A, {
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
// src/components/ErrorState.tsx
var Mn = {
	detailsTitle: "Technical Diagnostics",
	showDetails: "Show technical details",
	hideDetails: "Hide technical details",
	copy: "Copy",
	copied: "Copied",
	errorCodePrefix: "Error"
}, Nn = {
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
function Pn({ variant: e = "generic", title: t, message: n, errorCode: r, technicalDetails: a, retryLabel: c = "Try Again", onRetry: l, retrying: u = !1, secondaryActionLabel: f, onSecondaryAction: p, compact: m = !1, labels: h, presetOverrides: g }) {
	let [_, v] = x(!1), [y, b] = x(!1), S = {
		...Mn,
		...h
	}, C = Nn[e], ee = {
		icon: C.icon,
		title: g?.[e]?.title ?? C.title,
		message: g?.[e]?.message ?? C.message
	};
	async function w() {
		if (a) try {
			await navigator.clipboard.writeText(a), b(!0), setTimeout(() => b(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(L, {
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
			/* @__PURE__ */ o(A, {
				sx: (e) => ({
					width: 52,
					height: 52,
					borderRadius: "50%",
					bgcolor: D(e.palette.error.main, .1),
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}),
				children: /* @__PURE__ */ o(An, {
					name: ee.icon,
					size: "lg",
					tone: "error"
				})
			}),
			r === void 0 ? null : /* @__PURE__ */ o(E, {
				label: `${S.errorCodePrefix} ${r}`,
				size: "small",
				color: "error",
				variant: "outlined"
			}),
			/* @__PURE__ */ o(d, {
				variant: "h6",
				sx: { fontWeight: 600 },
				children: t ?? ee.title
			}),
			/* @__PURE__ */ o(d, {
				variant: "body2",
				color: "text.secondary",
				sx: { maxWidth: 460 },
				children: n ?? ee.message
			}),
			l || f && p || a ? /* @__PURE__ */ s(A, {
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
			a ? /* @__PURE__ */ o(Qe, {
				in: _,
				sx: {
					width: "100%",
					maxWidth: 640
				},
				children: /* @__PURE__ */ s(A, {
					sx: {
						mt: 1.5,
						border: 1,
						borderColor: "divider",
						borderRadius: 2,
						textAlign: "left",
						overflow: "hidden",
						bgcolor: "action.hover"
					},
					children: [/* @__PURE__ */ s(A, {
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
							onClick: w,
							children: y ? S.copied : S.copy
						})]
					}), /* @__PURE__ */ o(A, {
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
function Fn({ loading: e, label: t = "Loading...", description: n, fullScreen: r = !1, blur: i = !0, children: c }) {
	let l = /* @__PURE__ */ s(A, {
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
			/* @__PURE__ */ o(re, {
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
	return r ? /* @__PURE__ */ s(a, { children: [c, /* @__PURE__ */ o($e, {
		open: e,
		sx: {
			zIndex: 1500,
			backdropFilter: i ? "blur(3px)" : void 0
		},
		children: l
	})] }) : /* @__PURE__ */ s(A, {
		sx: { position: "relative" },
		children: [c, e ? /* @__PURE__ */ o(A, {
			sx: (e) => ({
				position: "absolute",
				inset: 0,
				zIndex: 10,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				bgcolor: D(e.palette.background.paper, .72),
				backdropFilter: i ? "blur(2px)" : void 0,
				borderRadius: "inherit"
			}),
			children: l
		}) : null]
	});
}
// src/components/SearchInput.tsx
function In({ placeholder: e = "Search...", value: t, defaultValue: n = "", onChange: r, onSearch: i, disabled: a = !1, fullWidth: s = !0, clearAriaLabel: c = "Clear search" }) {
	let [l, u] = x(n), d = t === void 0 ? l : t;
	function f(e) {
		t === void 0 && u(e), r?.(e);
	}
	return /* @__PURE__ */ o(w, {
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
			startAdornment: /* @__PURE__ */ o(et, {
				position: "start",
				children: /* @__PURE__ */ o(Ht, {})
			}),
			endAdornment: d ? /* @__PURE__ */ o(et, {
				position: "end",
				children: /* @__PURE__ */ o(j, {
					"aria-label": c,
					onClick: () => {
						f(""), i?.("");
					},
					edge: "end",
					size: "small",
					disabled: a,
					children: /* @__PURE__ */ o(Ut, {})
				})
			}) : void 0
		} }
	});
}
// src/components/Skeleton.tsx
function Ln({ variant: e = "rect", width: t = "100%", height: n = 20, lines: r = 3, rows: i = 5, columns: a = 4, count: c = 3, animated: l = !0 }) {
	let u = l ? "wave" : !1;
	return e === "paragraph" ? /* @__PURE__ */ o(A, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1,
			width: t
		},
		children: Array.from({ length: r }).map((e, t) => /* @__PURE__ */ o(J, {
			variant: "text",
			animation: u,
			height: 18,
			width: t === r - 1 ? "68%" : "100%"
		}, t))
	}) : e === "profile" ? /* @__PURE__ */ s(A, {
		sx: {
			display: "flex",
			alignItems: "center",
			gap: 1.5,
			width: t
		},
		children: [/* @__PURE__ */ o(J, {
			variant: "circular",
			animation: u,
			width: 44,
			height: 44
		}), /* @__PURE__ */ s(A, {
			sx: {
				flex: 1,
				display: "flex",
				flexDirection: "column",
				gap: .5
			},
			children: [/* @__PURE__ */ o(J, {
				variant: "text",
				animation: u,
				width: "45%",
				height: 20
			}), /* @__PURE__ */ o(J, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 16
			})]
		})]
	}) : e === "stats" ? /* @__PURE__ */ o(A, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(L, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2
			},
			children: [
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "55%",
					height: 16
				}),
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "40%",
					height: 36,
					sx: { my: .5 }
				}),
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "70%",
					height: 14
				})
			]
		}, t))
	}) : e === "card" ? /* @__PURE__ */ o(A, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(L, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2.5
			},
			children: [
				/* @__PURE__ */ o(J, {
					variant: "rounded",
					animation: u,
					height: 130,
					sx: { mb: 2 }
				}),
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "65%",
					height: 24
				}),
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "95%",
					height: 18
				}),
				/* @__PURE__ */ o(J, {
					variant: "text",
					animation: u,
					width: "75%",
					height: 18
				})
			]
		}, t))
	}) : e === "list" ? /* @__PURE__ */ o(L, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(A, {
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
				/* @__PURE__ */ o(J, {
					variant: "circular",
					animation: u,
					width: 36,
					height: 36
				}),
				/* @__PURE__ */ s(A, {
					sx: { flex: 1 },
					children: [/* @__PURE__ */ o(J, {
						variant: "text",
						animation: u,
						width: "40%",
						height: 20
					}), /* @__PURE__ */ o(J, {
						variant: "text",
						animation: u,
						width: "65%",
						height: 16
					})]
				}),
				/* @__PURE__ */ o(J, {
					variant: "rounded",
					animation: u,
					width: 56,
					height: 22
				})
			]
		}, t))
	}) : e === "table" ? /* @__PURE__ */ s(L, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: [/* @__PURE__ */ o(A, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: 1,
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(J, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 20
			}, t))
		}), Array.from({ length: i }).map((e, t) => /* @__PURE__ */ o(A, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: +(t < i - 1),
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(J, {
				variant: "text",
				animation: u,
				height: 18
			}, t))
		}, t))]
	}) : /* @__PURE__ */ o(J, {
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
}, Rn = {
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
function zn(e) {
	let t = e == null ? "" : String(e);
	return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
}
function Bn(e, t, n) {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i);
}
function Vn({ title: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingOverlay: c = !1, loadingText: l, error: u = null, errorDetails: f, onRetry: p, emptyMessage: m, emptyState: h, searchable: g = !1, searchPlaceholder: _, exportable: v = !1, exportFileName: b = "export", selectable: S = !1, selectedKeys: C, onSelectionChange: ee, bulkActions: w = [], rowActions: T, columnToggle: te = !1, densityToggle: E = !1, density: ne = "comfortable", pageSize: D = 10, pageSizeOptions: O, striped: re = !1, stickyHeader: ie = !1, toolbarActions: M, onRowClick: N, labels: P }) {
	let F = {
		loading: P?.loading ?? l ?? $.loading,
		empty: P?.empty ?? m ?? $.empty,
		searchPlaceholder: P?.searchPlaceholder ?? _ ?? $.searchPlaceholder,
		errorTitle: P?.errorTitle ?? $.errorTitle,
		retry: P?.retry ?? $.retry,
		densityComfortable: P?.densityComfortable ?? $.densityComfortable,
		densityCompact: P?.densityCompact ?? $.densityCompact,
		columns: P?.columns ?? $.columns,
		export: P?.export ?? $.export,
		exportWithCount: P?.exportWithCount ?? $.exportWithCount,
		exportCsv: P?.exportCsv ?? $.exportCsv,
		exportJson: P?.exportJson ?? $.exportJson,
		selectedCount: P?.selectedCount ?? $.selectedCount,
		clearSelection: P?.clearSelection ?? $.clearSelection,
		rowActionsAriaLabel: P?.rowActionsAriaLabel ?? $.rowActionsAriaLabel,
		noResultsTitle: P?.noResultsTitle ?? $.noResultsTitle,
		noResultsDescription: P?.noResultsDescription ?? $.noResultsDescription,
		clearSearch: P?.clearSearch ?? $.clearSearch
	}, I = {
		rowsPerPage: P?.pagination?.rowsPerPage ?? Rn.rowsPerPage,
		displayedRows: P?.pagination?.displayedRows ?? Rn.displayedRows,
		getItemAriaLabel: P?.pagination?.getItemAriaLabel ?? Rn.getItemAriaLabel
	}, [R, oe] = x(""), [z, se] = x(null), [ce, le] = x("asc"), [ue, B] = x(0), [V, de] = x(D), [fe, pe] = x(ne), [me, he] = x(() => t.filter((e) => e.hidden).map((e) => e.key)), [ge, _e] = x([]), [ve, ye] = x(null), [be, xe] = x(null), [Se, Ce] = x(null), H = C === void 0 ? ge : C, U = y(() => t.filter((e) => !me.includes(e.key)), [t, me]);
	function we(e) {
		return typeof r == "function" ? r(e) : String(e[r]);
	}
	let Te = y(() => {
		let e = R.trim().toLowerCase();
		return e ? n.filter((n) => t.some((t) => {
			let r = n[t.key];
			return r != null && String(r).toLowerCase().includes(e);
		})) : n;
	}, [
		n,
		t,
		R
	]), W = y(() => z ? [...Te].sort((e, t) => {
		let n = e[z], r = t[z];
		if (n === r) return 0;
		if (n == null) return 1;
		if (r == null) return -1;
		let i = typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r));
		return ce === "asc" ? i : -i;
	}) : Te, [
		Te,
		z,
		ce
	]), Ee = y(() => {
		if (V <= 0) return W;
		let e = ue * V;
		return W.slice(e, e + V);
	}, [
		W,
		ue,
		V
	]), G = y(() => n.filter((e) => {
		let t = typeof r == "function" ? r(e) : String(e[r]);
		return H.includes(t);
	}), [
		n,
		H,
		r
	]);
	function K(e) {
		C === void 0 && _e(e);
		let t = n.filter((t) => e.includes(we(t)));
		ee?.(e, t);
	}
	function De(e) {
		z === e ? le((e) => e === "asc" ? "desc" : "asc") : (se(e), le("asc")), B(0);
	}
	function Oe(e) {
		let t = G.length > 0 ? G : W;
		if (e === "csv") {
			let e = U.map((e) => zn(e.label)).join(","), n = t.map((e) => U.map((t) => {
				let n = e[t.key];
				return zn(t.exportValue ? t.exportValue(n, e) : n);
			}).join(","));
			Bn(`${b}.csv`, [e, ...n].join("\n"), "text/csv;charset=utf-8;");
		} else {
			let e = t.map((e) => {
				let t = {};
				return U.forEach((n) => {
					let r = e[n.key];
					t[n.key] = n.exportValue ? n.exportValue(r, e) : r;
				}), t;
			});
			Bn(`${b}.json`, JSON.stringify(e, null, 2), "application/json;charset=utf-8;");
		}
		ye(null);
	}
	let q = Ee.map(we), ke = q.length > 0 && q.every((e) => H.includes(e)), Ae = q.some((e) => H.includes(e)) && !ke, je = !!e || g || v || te || E || !!M, Me = O && O.length > 0 ? O : Array.from(/* @__PURE__ */ new Set([
		V,
		10,
		25,
		50
	])).sort((e, t) => e - t), Ne = U.length + +!!S + +!!T;
	return /* @__PURE__ */ s(L, {
		variant: "outlined",
		sx: {
			overflow: "hidden",
			borderRadius: 2
		},
		children: [
			je ? /* @__PURE__ */ s(A, {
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
				children: [/* @__PURE__ */ s(A, {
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
					}) : null, g ? /* @__PURE__ */ o(A, {
						sx: {
							flex: 1,
							maxWidth: 360
						},
						children: /* @__PURE__ */ o(In, {
							placeholder: F.searchPlaceholder,
							value: R,
							onChange: (e) => {
								oe(e), B(0);
							}
						})
					}) : null]
				}), /* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						M,
						E ? /* @__PURE__ */ o(k, {
							size: "small",
							variant: "outlined",
							onClick: () => pe((e) => e === "comfortable" ? "compact" : "comfortable"),
							children: fe === "compact" ? F.densityComfortable : F.densityCompact
						}) : null,
						te ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(k, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(Xt, {}),
							onClick: (e) => xe(e.currentTarget),
							children: F.columns
						}), /* @__PURE__ */ o(tt, {
							anchorEl: be,
							open: !!be,
							onClose: () => xe(null),
							children: t.map((e) => {
								let n = !me.includes(e.key);
								return /* @__PURE__ */ s(Y, {
									onClick: () => {
										he((r) => n ? r.length < t.length - 1 ? [...r, e.key] : r : r.filter((t) => t !== e.key));
									},
									children: [/* @__PURE__ */ o(ae, {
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
						v ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(k, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(Jt, {}),
							disabled: W.length === 0,
							onClick: (e) => ye(e.currentTarget),
							children: G.length > 0 ? F.exportWithCount(G.length) : F.export
						}), /* @__PURE__ */ s(tt, {
							anchorEl: ve,
							open: !!ve,
							onClose: () => ye(null),
							children: [/* @__PURE__ */ o(Y, {
								onClick: () => Oe("csv"),
								children: F.exportCsv
							}), /* @__PURE__ */ o(Y, {
								onClick: () => Oe("json"),
								children: F.exportJson
							})]
						})] }) : null
					]
				})]
			}) : null,
			S && G.length > 0 ? /* @__PURE__ */ s(A, {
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
					children: F.selectedCount(G.length)
				}), /* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [w.map((e, t) => /* @__PURE__ */ o(k, {
						size: "small",
						variant: e.tone === "outlined" ? "outlined" : "contained",
						color: e.tone === "danger" ? "error" : "primary",
						onClick: () => e.onClick(G),
						children: e.label
					}, `${e.label}-${t}`)), /* @__PURE__ */ o(k, {
						size: "small",
						variant: "text",
						onClick: () => K([]),
						children: F.clearSelection
					})]
				})]
			}) : null,
			/* @__PURE__ */ o(Fn, {
				loading: c,
				label: F.loading,
				children: /* @__PURE__ */ o(it, {
					sx: ie ? { maxHeight: 460 } : void 0,
					children: /* @__PURE__ */ s(nt, {
						stickyHeader: ie,
						size: fe === "compact" ? "small" : "medium",
						children: [/* @__PURE__ */ o(at, { children: /* @__PURE__ */ s(st, { children: [
							S ? /* @__PURE__ */ o(X, {
								padding: "checkbox",
								sx: { bgcolor: "background.paper" },
								children: /* @__PURE__ */ o(ae, {
									size: "small",
									indeterminate: Ae,
									checked: ke,
									onChange: (e) => {
										e.target.checked ? K(Array.from(/* @__PURE__ */ new Set([...H, ...q]))) : K(H.filter((e) => !q.includes(e)));
									}
								})
							}) : null,
							U.map((e) => /* @__PURE__ */ o(X, {
								align: e.align ?? "left",
								sx: {
									width: e.width,
									fontWeight: 600,
									bgcolor: "background.paper"
								},
								children: e.sortable ? /* @__PURE__ */ o(ct, {
									active: z === e.key,
									direction: z === e.key ? ce : "asc",
									onClick: () => De(e.key),
									children: e.label
								}) : e.label
							}, e.key)),
							T ? /* @__PURE__ */ o(X, {
								align: "right",
								sx: {
									width: 52,
									bgcolor: "background.paper"
								}
							}) : null
						] }) }), /* @__PURE__ */ o(rt, { children: i ? Array.from({ length: Math.min(V, 5) }).map((e, t) => /* @__PURE__ */ o(st, { children: /* @__PURE__ */ o(X, {
							colSpan: Ne,
							children: /* @__PURE__ */ o(Ln, {
								variant: "text",
								height: 22
							})
						}) }, `skeleton-${t}`)) : u ? /* @__PURE__ */ o(st, { children: /* @__PURE__ */ o(X, {
							colSpan: Ne,
							sx: { p: 0 },
							children: /* @__PURE__ */ o(Pn, {
								compact: !0,
								variant: "server",
								title: F.errorTitle,
								message: u,
								technicalDetails: f,
								retryLabel: F.retry,
								onRetry: p
							})
						}) }) : Ee.length === 0 ? /* @__PURE__ */ o(st, { children: /* @__PURE__ */ o(X, {
							colSpan: Ne,
							sx: { p: 0 },
							children: R.trim() ? /* @__PURE__ */ o(jn, {
								compact: !0,
								icon: "search",
								title: F.noResultsTitle,
								description: F.noResultsDescription(R.trim()),
								actionLabel: F.clearSearch,
								onAction: () => {
									oe(""), B(0);
								}
							}) : /* @__PURE__ */ o(jn, {
								compact: !0,
								icon: h?.icon ?? "inventory",
								title: h?.title ?? F.empty,
								description: h?.description,
								actionLabel: h?.actionLabel,
								onAction: h?.onAction,
								secondaryActionLabel: h?.secondaryActionLabel,
								onSecondaryAction: h?.onSecondaryAction
							})
						}) }) : Ee.map((e, t) => {
							let n = we(e), r = H.includes(n), i = T ? T(e) : [];
							return /* @__PURE__ */ s(st, {
								hover: !!N,
								selected: r,
								onClick: N ? () => N(e) : void 0,
								sx: {
									cursor: N ? "pointer" : "default",
									bgcolor: re && !r && t % 2 == 1 ? "action.hover" : void 0
								},
								children: [
									S ? /* @__PURE__ */ o(X, {
										padding: "checkbox",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ o(ae, {
											size: "small",
											checked: r,
											onChange: (e) => {
												e.target.checked ? K([...H, n]) : K(H.filter((e) => e !== n));
											}
										})
									}) : null,
									U.map((t) => {
										let n = e[t.key];
										return /* @__PURE__ */ o(X, {
											align: t.align ?? "left",
											children: t.render ? t.render(n, e) : n == null ? "—" : String(n)
										}, t.key);
									}),
									T ? /* @__PURE__ */ o(X, {
										align: "right",
										onClick: (e) => e.stopPropagation(),
										children: i.length > 0 ? /* @__PURE__ */ o(j, {
											"aria-label": F.rowActionsAriaLabel,
											size: "small",
											onClick: (e) => Ce({
												anchor: e.currentTarget,
												actions: i
											}),
											children: /* @__PURE__ */ o(Yt, {})
										}) : null
									}) : null
								]
							}, n);
						}) })]
					})
				})
			}),
			Se ? /* @__PURE__ */ o(tt, {
				anchorEl: Se.anchor,
				open: !0,
				onClose: () => Ce(null),
				children: Se.actions.map((e, t) => /* @__PURE__ */ o(Y, {
					disabled: e.disabled,
					sx: e.tone === "danger" ? { color: "error.main" } : void 0,
					onClick: () => {
						Ce(null), e.onClick();
					},
					children: e.label
				}, `${e.label}-${t}`))
			}) : null,
			!u && V > 0 && W.length > 0 ? /* @__PURE__ */ o(ot, {
				component: "div",
				count: W.length,
				page: ue,
				onPageChange: (e, t) => B(t),
				rowsPerPage: V,
				rowsPerPageOptions: Me,
				onRowsPerPageChange: (e) => {
					de(parseInt(e.target.value, 10)), B(0);
				},
				labelRowsPerPage: I.rowsPerPage,
				labelDisplayedRows: ({ from: e, to: t, count: n }) => I.displayedRows({
					from: e,
					to: t,
					count: n
				}),
				getItemAriaLabel: (e) => I.getItemAriaLabel(e)
			}) : null
		]
	});
}
// src/components/DateInput.tsx
function Hn({ label: e, name: t, value: n, defaultValue: r, min: i, max: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(w, {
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
var Un = {
	sm: 1.5,
	md: 3,
	lg: 5
};
function Wn({ label: e, spacing: t = "md" }) {
	return /* @__PURE__ */ o(Z, {
		sx: { my: Un[t] },
		children: e ? /* @__PURE__ */ o(d, {
			variant: "caption",
			color: "text.secondary",
			children: e
		}) : null
	});
}
// src/components/Drawer.tsx
var Gn = {
	sm: 320,
	md: 420,
	lg: 560
};
function Kn({ open: e, onClose: t, title: n, anchor: r = "right", width: i = "md", actions: c, children: l }) {
	return /* @__PURE__ */ o(lt, {
		anchor: r,
		open: e,
		onClose: t,
		children: /* @__PURE__ */ s(A, {
			sx: {
				width: {
					xs: "100vw",
					sm: Gn[i]
				},
				height: "100%",
				display: "flex",
				flexDirection: "column"
			},
			children: [
				/* @__PURE__ */ s(A, {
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
					}), /* @__PURE__ */ o(j, {
						"aria-label": "Close drawer",
						onClick: t,
						size: "small",
						children: /* @__PURE__ */ o(Ut, {})
					})]
				}),
				/* @__PURE__ */ o(Z, {}),
				/* @__PURE__ */ o(A, {
					sx: {
						p: 2.5,
						flex: 1,
						overflowY: "auto"
					},
					children: l
				}),
				c ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Z, {}), /* @__PURE__ */ o(A, {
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
function qn({ trigger: e, items: t }) {
	let [n, r] = x(null);
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(A, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => r(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(tt, {
		anchorEl: n,
		open: !!n,
		onClose: () => r(null),
		children: t.map((e, t) => /* @__PURE__ */ o(Y, {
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
var Jn = class extends f {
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
			return /* @__PURE__ */ o(Pn, {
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
function Yn({ label: e = "Upload files", accept: t, multiple: n = !1, helperText: r, error: i, disabled: a = !1, onFilesChange: c }) {
	let l = b(null), [u, f] = x([]);
	function p(e) {
		if (!e) return;
		let t = Array.from(e);
		f(t), c?.(t);
	}
	return /* @__PURE__ */ s(A, {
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
			/* @__PURE__ */ s(A, {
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
					/* @__PURE__ */ o(Kt, {}),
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
			u.length > 0 ? /* @__PURE__ */ o(A, {
				sx: {
					display: "flex",
					flexWrap: "wrap",
					gap: .75
				},
				children: u.map((e, t) => /* @__PURE__ */ o(E, {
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
function Xn({ options: e, value: t, defaultValue: n = [], multiple: r = !0, onChange: i }) {
	let [a, s] = x(n), c = t === void 0 ? a : t;
	function l(e) {
		let n = c.includes(e), a;
		a = r ? n ? c.filter((t) => t !== e) : [...c, e] : n ? [] : [e], t === void 0 && s(a), i?.(a);
	}
	return /* @__PURE__ */ o(A, {
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1
		},
		children: e.map((e) => {
			let t = c.includes(e.value);
			return /* @__PURE__ */ o(E, {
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
function Zn({ brand: e, description: t, columns: n = [], copyright: r, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(A, {
		component: "footer",
		sx: {
			bgcolor: "background.paper",
			borderTop: 1,
			borderColor: "divider",
			py: 5
		},
		children: /* @__PURE__ */ s(le, {
			maxWidth: !i && "lg",
			children: [/* @__PURE__ */ s(A, {
				sx: {
					display: "grid",
					gap: 4,
					gridTemplateColumns: {
						xs: "1fr",
						md: n.length > 0 ? "1.4fr repeat(auto-fit, minmax(140px, 1fr))" : "1fr"
					}
				},
				children: [e || t ? /* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [e ? /* @__PURE__ */ o(A, {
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
				}) : null, n.map((e) => /* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: e.title
					}), e.links.map((e) => /* @__PURE__ */ o(M, {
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
var Qn = {
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function $n({ children: e, variant: t = "body", tone: i = "default", align: a = "left", truncate: s = !1, as: c }) {
	let l = n[t], u = c ?? l.defaultElement;
	return /* @__PURE__ */ o(d, {
		component: u,
		align: a,
		noWrap: s,
		sx: (e) => {
			let n = e.tokens?.textVariants[t] ?? l, a = e.tokens?.typography.fontFamily.mono ?? r.fontFamily.mono;
			return {
				margin: 0,
				color: Qn[i],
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
function er({ children: e, variant: t = "h2", tone: n = "default", align: r = "left", as: i }) {
	return /* @__PURE__ */ o($n, {
		variant: t,
		tone: n,
		align: r,
		as: i,
		children: e
	});
}
// src/components/Surface.tsx
var tr = {
	none: 0,
	sm: 2,
	md: 3,
	lg: 4
};
function nr({ children: e, variant: t = "outlined", padding: n = "md", radius: r = "md" }) {
	return /* @__PURE__ */ o(L, {
		variant: t === "outlined" ? "outlined" : "elevation",
		elevation: t === "elevated" ? 2 : 0,
		sx: (e) => {
			let a = e.tokens?.spacing.radii ?? i.spacing.radii, o = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return {
				p: tr[n],
				borderRadius: `${a[r]}px`,
				boxShadow: t === "elevated" ? o.md : "none"
			};
		},
		children: e
	});
}
// src/components/FormSection.tsx
function rr({ title: e, description: t, children: n, actions: r }) {
	return /* @__PURE__ */ o(nr, {
		variant: "outlined",
		padding: "lg",
		children: /* @__PURE__ */ s(Cn, {
			gap: "md",
			children: [
				e || t ? /* @__PURE__ */ s(Cn, {
					gap: "xs",
					children: [e ? /* @__PURE__ */ o(er, {
						variant: "h4",
						children: e
					}) : null, t ? /* @__PURE__ */ o($n, {
						variant: "body-sm",
						tone: "muted",
						children: t
					}) : null]
				}) : null,
				/* @__PURE__ */ o(Cn, {
					gap: "md",
					children: n
				}),
				r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Z, {}), /* @__PURE__ */ o(A, {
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
var ir = {
	sm: 1.5,
	md: 2.5,
	lg: 4
};
function ar({ children: e, columns: t = 3, gap: n = "md" }) {
	return /* @__PURE__ */ o(A, {
		sx: {
			display: "grid",
			gap: ir[n],
			gridTemplateColumns: {
				xs: "1fr",
				sm: t >= 2 ? "repeat(2, minmax(0, 1fr))" : "1fr",
				md: `repeat(${t}, minmax(0, 1fr))`
			}
		},
		children: e
	});
}
// src/components/IconButton.tsx
var or = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function sr({ label: e, icon: t, variant: n = "ghost", size: r = "md", disabled: i = !1, onClick: a }) {
	return /* @__PURE__ */ o(j, {
		"aria-label": e,
		size: or[r],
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
var cr = {
	none: "0px",
	sm: "6px",
	md: "10px",
	lg: "16px",
	circle: "9999px"
};
function lr({ src: e, alt: t, aspectRatio: n = "auto", fit: r = "cover", radius: i = "md", caption: a }) {
	return /* @__PURE__ */ s(A, {
		component: "figure",
		sx: {
			m: 0,
			width: "100%"
		},
		children: [/* @__PURE__ */ o(A, {
			component: "img",
			src: e,
			alt: t,
			sx: {
				display: "block",
				width: "100%",
				aspectRatio: n === "auto" ? void 0 : n,
				objectFit: r,
				borderRadius: cr[i]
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
function ur({ label: e, name: t, type: n = "text", placeholder: r, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(w, {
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
function dr({ items: e, columns: t = 1, divided: n = !0 }) {
	return /* @__PURE__ */ o(L, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(A, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					sm: t === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr"
				}
			},
			children: e.map((r, i) => /* @__PURE__ */ s(A, {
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
function fr({ href: e, children: t, external: n = !1, underline: r = "hover" }) {
	return /* @__PURE__ */ o(M, {
		href: e,
		underline: r,
		target: n ? "_blank" : void 0,
		rel: n ? "noopener noreferrer" : void 0,
		children: t
	});
}
// src/components/List.tsx
function pr({ items: e, divided: t = !0 }) {
	return /* @__PURE__ */ o(L, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(ut, {
			disablePadding: !0,
			children: e.map((n, r) => {
				let i = /* @__PURE__ */ s(a, { children: [
					n.avatarName ? /* @__PURE__ */ o(ft, { children: /* @__PURE__ */ o(nn, {
						name: n.avatarName,
						size: "sm"
					}) }) : null,
					/* @__PURE__ */ o(mt, {
						primary: n.title,
						secondary: n.subtitle
					}),
					n.meta ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: n.meta
					}) : null
				] });
				return /* @__PURE__ */ s(p, { children: [n.onClick ? /* @__PURE__ */ o(pt, {
					onClick: n.onClick,
					children: i
				}) : /* @__PURE__ */ o(dt, { children: i }), t && r < e.length - 1 ? /* @__PURE__ */ o(Z, {}) : null] }, n.id);
			})
		})
	});
}
// src/components/MultiSelect.tsx
function mr({ label: e, name: t, options: n, value: r, defaultValue: i = [], placeholder: a = "Select options", onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i), g = r === void 0 ? m : r, _ = new Map(n.map((e) => [e.value, e.label]));
	return /* @__PURE__ */ s(ht, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(_t, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ o(vt, {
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
				renderValue: (e) => e.length === 0 ? /* @__PURE__ */ o(A, {
					component: "span",
					sx: { color: "text.secondary" },
					children: a
				}) : /* @__PURE__ */ o(A, {
					sx: {
						display: "flex",
						flexWrap: "wrap",
						gap: .5
					},
					children: e.map((e) => /* @__PURE__ */ o(E, {
						label: _.get(e) ?? e,
						size: "small"
					}, e))
				}),
				children: n.map((e) => /* @__PURE__ */ o(Y, {
					value: e.value,
					children: e.label
				}, e.value))
			}),
			l || u ? /* @__PURE__ */ o(gt, { children: l ?? u }) : null
		]
	});
}
// src/components/Navbar.tsx
function hr({ brand: e, links: t = [], actions: n, sticky: r = !0, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(yt, {
		position: r ? "sticky" : "static",
		color: "default",
		elevation: 0,
		sx: {
			bgcolor: "background.paper",
			borderBottom: 1,
			borderColor: "divider"
		},
		children: /* @__PURE__ */ o(le, {
			maxWidth: !i && "lg",
			children: /* @__PURE__ */ s(bt, {
				disableGutters: !0,
				sx: {
					gap: 3,
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 3
					},
					children: [/* @__PURE__ */ o(A, {
						sx: {
							fontWeight: 700,
							fontSize: "1.125rem"
						},
						children: e
					}), t.length > 0 ? /* @__PURE__ */ o(A, {
						component: "nav",
						sx: {
							display: {
								xs: "none",
								sm: "flex"
							},
							gap: 2.5
						},
						children: t.map((e) => /* @__PURE__ */ o(M, {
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
				}), n ? /* @__PURE__ */ o(A, {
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
function gr({ items: e, onMarkAllRead: t, onClear: n, emptyMessage: r = "You are all caught up." }) {
	let [i, c] = x(null), l = e.filter((e) => e.unread).length;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(j, {
		"aria-label": "Notifications",
		onClick: (e) => c(e.currentTarget),
		size: "small",
		sx: {
			border: 1,
			borderColor: "divider",
			borderRadius: 2
		},
		children: /* @__PURE__ */ o(xt, {
			badgeContent: l,
			color: "error",
			children: /* @__PURE__ */ o(qt, {})
		})
	}), /* @__PURE__ */ s(St, {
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
			/* @__PURE__ */ s(A, {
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
				}), /* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						gap: .5
					},
					children: [t && l > 0 ? /* @__PURE__ */ o(k, {
						size: "small",
						variant: "text",
						onClick: t,
						children: "Mark all read"
					}) : null, n && e.length > 0 ? /* @__PURE__ */ o(k, {
						size: "small",
						variant: "text",
						onClick: n,
						children: "Clear"
					}) : null]
				})]
			}),
			/* @__PURE__ */ o(Z, {}),
			e.length === 0 ? /* @__PURE__ */ o(A, {
				sx: {
					p: 3,
					textAlign: "center"
				},
				children: /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					children: r
				})
			}) : /* @__PURE__ */ o(A, {
				sx: {
					maxHeight: 340,
					overflowY: "auto"
				},
				children: e.map((t, n) => /* @__PURE__ */ s(p, { children: [/* @__PURE__ */ s(A, {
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
					children: [/* @__PURE__ */ o(A, { sx: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						mt: .75,
						flexShrink: 0,
						bgcolor: t.unread ? "primary.main" : "transparent"
					} }), /* @__PURE__ */ s(A, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ s(A, {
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
function _r({ label: e, name: t, placeholder: n, value: r, defaultValue: i, min: a, max: s, step: c = 1, onChange: l, error: u, helperText: d, required: f = !1, disabled: p = !1, fullWidth: m = !0 }) {
	return /* @__PURE__ */ o(w, {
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
function vr({ page: e, totalPages: t, onChange: n, size: r = "md" }) {
	return /* @__PURE__ */ o(Ct, {
		page: e,
		count: t,
		onChange: (e, t) => n(t),
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		shape: "rounded"
	});
}
// src/components/PasswordInput.tsx
function yr({ label: e = "Password", name: t, placeholder: n, value: r, defaultValue: i, onChange: a, error: s, helperText: c, required: l = !1, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(!1);
	return /* @__PURE__ */ o(w, {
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
		slotProps: { input: { endAdornment: /* @__PURE__ */ o(et, {
			position: "end",
			children: /* @__PURE__ */ o(j, {
				"aria-label": f ? "Hide password" : "Show password",
				onClick: () => p((e) => !e),
				edge: "end",
				size: "small",
				disabled: u,
				children: /* @__PURE__ */ o(Wt, { off: f })
			})
		}) } }
	});
}
// src/components/Popover.tsx
var br = {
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
function xr({ trigger: e, children: t, placement: n = "bottom-start" }) {
	let [r, i] = x(null), c = br[n];
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(A, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => i(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(St, {
		open: !!r,
		anchorEl: r,
		onClose: () => i(null),
		anchorOrigin: c.anchor,
		transformOrigin: c.transform,
		children: /* @__PURE__ */ o(A, {
			sx: {
				p: 2,
				minWidth: 220
			},
			children: t
		})
	})] });
}
// src/components/ProfileMenu.tsx
var Sr = {
	online: "#16A34A",
	away: "#D97706",
	busy: "#DC2626",
	offline: "#94A3B8"
};
function Cr({ name: e, email: t, role: n, avatarSrc: r, status: i = "online", compact: c = !1, items: l }) {
	let [u, f] = x(null), m = !!u;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s(A, {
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
			/* @__PURE__ */ s(A, {
				sx: {
					position: "relative",
					display: "inline-flex"
				},
				children: [/* @__PURE__ */ o(nn, {
					name: e,
					src: r,
					size: "sm"
				}), /* @__PURE__ */ o(A, { sx: {
					position: "absolute",
					right: -1,
					bottom: -1,
					width: 10,
					height: 10,
					borderRadius: "50%",
					bgcolor: Sr[i],
					border: "2px solid",
					borderColor: "background.paper"
				} })]
			}),
			c ? null : /* @__PURE__ */ s(A, {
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
			/* @__PURE__ */ o(Gt, {})
		]
	}), /* @__PURE__ */ s(tt, {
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
			/* @__PURE__ */ s(A, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ s(A, {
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
					}), n ? /* @__PURE__ */ o(E, {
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
			l.map((e, t) => /* @__PURE__ */ s(p, { children: [e.dividerBefore ? /* @__PURE__ */ o(Z, {}) : null, /* @__PURE__ */ s(Y, {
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
				children: [/* @__PURE__ */ s(A, { children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 500 },
					children: e.label
				}), e.description ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { display: "block" },
					children: e.description
				}) : null] }), e.badge ? /* @__PURE__ */ o(E, {
					label: e.badge,
					size: "small"
				}) : null]
			})] }, `${e.label}-${t}`))
		]
	})] });
}
// src/components/Progress.tsx
function wr({ value: e, label: t, showValue: n = !0, tone: r = "primary" }) {
	let i = Math.max(0, Math.min(100, e));
	return /* @__PURE__ */ s(A, {
		sx: { width: "100%" },
		children: [t || n ? /* @__PURE__ */ s(A, {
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
		}) : null, /* @__PURE__ */ o(wt, {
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
function Tr({ label: e, name: t, options: n, value: r, defaultValue: i, direction: a = "column", onChange: c, error: l, disabled: u = !1 }) {
	return /* @__PURE__ */ s(ht, {
		error: !!l,
		disabled: u,
		children: [
			e ? /* @__PURE__ */ o(Tt, { children: e }) : null,
			/* @__PURE__ */ o(Dt, {
				name: t,
				value: r,
				defaultValue: i,
				row: a === "row",
				onChange: (e, t) => c?.(t),
				children: n.map((e) => /* @__PURE__ */ o(I, {
					value: e.value,
					disabled: u || e.disabled,
					control: /* @__PURE__ */ o(Et, { size: "small" }),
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
			l ? /* @__PURE__ */ o(gt, { children: l }) : null
		]
	});
}
// src/components/Rating.tsx
var Er = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function Dr({ label: e, value: t, defaultValue: n = 0, max: r = 5, readOnly: i = !1, size: a = "md", onChange: c }) {
	let [l, u] = x(n);
	return /* @__PURE__ */ s(A, {
		sx: {
			display: "inline-flex",
			flexDirection: "column",
			gap: .5
		},
		children: [e ? /* @__PURE__ */ o(d, {
			variant: "body2",
			sx: { fontWeight: 500 },
			children: e
		}) : null, /* @__PURE__ */ o(Ot, {
			value: t === void 0 ? l : t,
			max: r,
			readOnly: i,
			size: Er[a],
			onChange: (e, n) => {
				let r = n ?? 0;
				t === void 0 && u(r), c?.(r);
			}
		})]
	});
}
// src/components/Section.tsx
var Or = {
	sm: 4,
	md: 7,
	lg: 10
}, kr = {
	default: "background.default",
	subtle: "action.hover",
	paper: "background.paper"
};
function Ar({ id: e, children: t, surface: n = "default", spacing: r = "md" }) {
	return /* @__PURE__ */ o(A, {
		id: e,
		component: "section",
		sx: {
			width: "100%",
			py: Or[r],
			bgcolor: kr[n]
		},
		children: t
	});
}
// src/components/SegmentedControl.tsx
function jr({ options: e, value: t, defaultValue: n, size: r = "md", onChange: i }) {
	let [a, s] = x(n ?? e[0]?.value ?? "");
	return /* @__PURE__ */ o(At, {
		exclusive: !0,
		value: t === void 0 ? a : t,
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		onChange: (e, n) => {
			n !== null && (t === void 0 && s(n), i?.(n));
		},
		children: e.map((e) => /* @__PURE__ */ o(kt, {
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
function Mr({ label: e, name: t, options: n, value: r, defaultValue: i = "", placeholder: a, onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i);
	return /* @__PURE__ */ s(ht, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(_t, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ s(vt, {
				labelId: e ? p : void 0,
				label: e,
				name: t,
				value: r === void 0 ? m : r,
				displayEmpty: !!a,
				onChange: (e) => {
					let t = String(e.target.value);
					r === void 0 && h(t), c?.(t);
				},
				children: [a ? /* @__PURE__ */ o(Y, {
					value: "",
					disabled: !0,
					children: a
				}) : null, n.map((e) => /* @__PURE__ */ o(Y, {
					value: e.value,
					children: e.label
				}, e.value))]
			}),
			l || u ? /* @__PURE__ */ o(gt, { children: l ?? u }) : null
		]
	});
}
// src/components/Sidebar.tsx
var Nr = {
	sm: 220,
	md: 256,
	lg: 296
}, Pr = {
	primary: "primary",
	neutral: "default",
	success: "success",
	warning: "warning",
	error: "error"
};
function Fr(e) {
	return e ? typeof e == "string" ? /* @__PURE__ */ o(An, {
		name: e,
		size: "sm"
	}) : e : null;
}
function Ir({ sections: e, variant: t = "default", activeVariant: n = "soft", width: r = "md", bordered: i = !0, collapsible: c = !1, collapsed: l, defaultCollapsed: u = !1, onCollapsedChange: f, header: m, collapsedHeader: h, footer: g }) {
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
	function ee(e) {
		S((t) => ({
			...t,
			[e]: !t[e]
		}));
	}
	let w = t === "compact", T = t === "floating", te = t === "tinted", ne = y ? 74 : Nr[r];
	function O(e) {
		return e ? n === "bar" ? (e) => ({
			bgcolor: D(e.palette.primary.main, .08),
			color: "primary.main",
			boxShadow: `inset 3px 0 0 ${e.palette.primary.main}`,
			borderRadius: "0 8px 8px 0",
			"&:hover": { bgcolor: D(e.palette.primary.main, .13) },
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
			bgcolor: D(e.palette.primary.main, .1),
			color: "primary.main",
			"&:hover": { bgcolor: D(e.palette.primary.main, .16) },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		}) : { "&:hover": { bgcolor: "action.hover" } };
	}
	return /* @__PURE__ */ s(A, {
		component: "aside",
		sx: (e) => ({
			width: {
				xs: "100%",
				md: ne
			},
			flexShrink: 0,
			transition: "width 180ms ease",
			bgcolor: te ? D(e.palette.text.primary, .025) : "background.paper",
			borderStyle: "solid",
			borderColor: D(e.palette.divider, .8),
			borderWidth: 0,
			borderTopWidth: i && T ? "1px" : 0,
			borderLeftWidth: i && T ? "1px" : 0,
			borderRightWidth: i ? T ? "1px" : {
				xs: 0,
				md: "1px"
			} : 0,
			borderBottomWidth: i ? T ? "1px" : {
				xs: "1px",
				md: 0
			} : 0,
			borderRadius: T ? 3 : 0,
			m: T ? {
				xs: 1,
				md: 2
			} : 0,
			boxShadow: T ? e.shadows[1] : "none",
			display: "flex",
			flexDirection: "column",
			minHeight: { md: T ? "calc(100% - 32px)" : "100%" },
			overflow: "hidden"
		}),
		children: [
			m || h || c ? /* @__PURE__ */ s(A, {
				sx: {
					px: y ? 1.25 : 2,
					py: w ? 1.25 : 1.75,
					display: "flex",
					alignItems: "center",
					justifyContent: y ? "center" : "space-between",
					gap: 1
				},
				children: [y ? h ? /* @__PURE__ */ o(A, { children: h }) : null : m ? /* @__PURE__ */ o(A, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: m
				}) : /* @__PURE__ */ o("span", {}), c ? /* @__PURE__ */ o(Mt, {
					title: y ? "Expand sidebar" : "Collapse sidebar",
					placement: "right",
					children: /* @__PURE__ */ o(j, {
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
						children: o(y ? ge : he, { fontSize: "small" })
					})
				}) : null]
			}) : null,
			/* @__PURE__ */ o(A, {
				sx: {
					px: y || w ? 1 : 1.5,
					pb: 2,
					pt: .5,
					flex: 1,
					display: "flex",
					flexDirection: "column",
					gap: w ? 1.5 : 2.25,
					overflowY: "auto"
				},
				children: e.map((e, t) => /* @__PURE__ */ s(A, { children: [e.title && !y ? /* @__PURE__ */ o(d, {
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
				}) : null, /* @__PURE__ */ o(ut, {
					disablePadding: !0,
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: .35
					},
					children: e.items.map((e) => {
						let t = !!e.children?.length, r = !!b[e.label], i = Fr(e.icon), c = /* @__PURE__ */ s(pt, {
							component: e.href && !t ? "a" : "button",
							href: e.href && !t ? e.href : void 0,
							disabled: e.disabled,
							selected: e.active,
							onClick: () => {
								t ? (y && C(), ee(e.label)) : e.onClick?.();
							},
							sx: {
								borderRadius: 2,
								py: w ? .6 : .85,
								px: y ? 1 : 1.5,
								justifyContent: y ? "center" : "flex-start",
								width: "100%",
								textAlign: "left",
								color: "text.secondary",
								...O(e.active)
							},
							children: [i ? /* @__PURE__ */ o(jt, {
								sx: {
									minWidth: y ? 0 : 32,
									color: e.active ? "inherit" : "text.secondary",
									justifyContent: "center"
								},
								children: i
							}) : null, y ? null : /* @__PURE__ */ s(a, { children: [
								/* @__PURE__ */ o(mt, {
									primary: e.label,
									slotProps: { primary: {
										variant: "body2",
										noWrap: !0,
										sx: { fontWeight: e.active ? 600 : 500 }
									} }
								}),
								e.badge === void 0 ? null : /* @__PURE__ */ o(E, {
									label: e.badge,
									size: "small",
									color: e.active && n === "pill" ? "default" : Pr[e.badgeTone ?? "primary"],
									sx: e.active && n === "pill" ? {
										bgcolor: "rgba(255,255,255,0.22)",
										color: "inherit"
									} : {
										height: 20,
										fontSize: "0.7rem"
									}
								}),
								t ? o(r ? _e : me, { fontSize: "small" }) : null
							] })]
						});
						return /* @__PURE__ */ s(p, { children: [y ? /* @__PURE__ */ o(Mt, {
							title: e.label,
							placement: "right",
							arrow: !0,
							children: /* @__PURE__ */ o("span", { children: c })
						}) : c, t && !y ? /* @__PURE__ */ o(Qe, {
							in: r,
							timeout: "auto",
							unmountOnExit: !0,
							children: /* @__PURE__ */ o(ut, {
								disablePadding: !0,
								sx: {
									pl: i ? 4 : 2,
									pt: .25,
									display: "flex",
									flexDirection: "column",
									gap: .25
								},
								children: e.children?.map((e) => /* @__PURE__ */ s(pt, {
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
										...O(e.active)
									},
									children: [/* @__PURE__ */ o(mt, {
										primary: e.label,
										slotProps: { primary: {
											variant: "body2",
											noWrap: !0,
											sx: {
												fontSize: "0.8125rem",
												fontWeight: e.active ? 600 : 400
											}
										} }
									}), e.badge === void 0 ? null : /* @__PURE__ */ o(E, {
										label: e.badge,
										size: "small",
										color: Pr[e.badgeTone ?? "neutral"],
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
			g && !y ? /* @__PURE__ */ o(A, {
				sx: (e) => ({
					p: w ? 1.5 : 2,
					borderStyle: "solid",
					borderWidth: 0,
					borderTopWidth: "1px",
					borderColor: D(e.palette.divider, .7)
				}),
				children: g
			}) : null
		]
	});
}
// src/components/Slider.tsx
function Lr({ label: e, value: t, defaultValue: n = 50, min: r = 0, max: i = 100, step: a = 1, showValue: c = !0, onChange: l, disabled: u = !1 }) {
	let [f, p] = x(n), m = t === void 0 ? f : t;
	return /* @__PURE__ */ s(A, {
		sx: { width: "100%" },
		children: [e || c ? /* @__PURE__ */ s(A, {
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
		}) : null, /* @__PURE__ */ o(Nt, {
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
var Rr = {
	sm: 18,
	md: 28,
	lg: 40
};
function zr({ size: e = "md", label: t }) {
	return /* @__PURE__ */ s(A, {
		role: "status",
		sx: {
			display: "inline-flex",
			alignItems: "center",
			gap: 1.5
		},
		children: [/* @__PURE__ */ o(re, {
			size: Rr[e],
			color: "primary"
		}), t ? /* @__PURE__ */ o(d, {
			variant: "body2",
			color: "text.secondary",
			children: t
		}) : null]
	});
}
// src/components/StatCard.tsx
var Br = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
};
function Vr({ label: e, value: t, change: n, changeTone: r = "neutral", helperText: i }) {
	return /* @__PURE__ */ o(N, {
		elevation: 0,
		children: /* @__PURE__ */ s(F, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: .75
			},
			children: [
				/* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { fontWeight: 500 },
					children: e
				}),
				/* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						alignItems: "baseline",
						gap: 1.5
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
							color: Br[r]
						},
						children: n
					}) : null]
				}),
				i ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					children: i
				}) : null
			]
		})
	});
}
// src/components/Stepper.tsx
function Hr({ steps: e, activeStep: t, orientation: n = "horizontal" }) {
	return /* @__PURE__ */ o(It, {
		activeStep: t,
		orientation: n,
		children: e.map((e, t) => /* @__PURE__ */ o(Pt, { children: /* @__PURE__ */ o(Ft, {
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
function Ur({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(I, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(Lt, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/Tabs.tsx
function Wr({ items: e, value: t, defaultValue: n, onChange: r }) {
	let i = e[0]?.value ?? "", [a, c] = x(n ?? i), l = t === void 0 ? a : t, u = e.find((e) => e.value === l);
	return /* @__PURE__ */ s(A, { children: [/* @__PURE__ */ o(zt, {
		value: l,
		onChange: (e, n) => {
			t === void 0 && c(n), r?.(n);
		},
		sx: {
			borderBottom: 1,
			borderColor: "divider"
		},
		children: e.map((e) => /* @__PURE__ */ o(Rt, {
			value: e.value,
			label: e.label,
			disabled: e.disabled
		}, e.value))
	}), u?.content === void 0 ? null : /* @__PURE__ */ o(A, {
		sx: { pt: 2 },
		children: u.content
	})] });
}
// src/components/TagInput.tsx
function Gr({ label: e, value: t, defaultValue: n = [], placeholder: r = "Type and press Enter...", maxTags: i, onChange: a, error: c, helperText: l, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(n), [m, h] = x(""), g = t === void 0 ? f : t;
	function _(e) {
		t === void 0 && p(e), a?.(e);
	}
	function v(e) {
		let t = e.trim();
		t && (g.includes(t) ? h("") : i !== void 0 && g.length >= i || (_([...g, t]), h("")));
	}
	return /* @__PURE__ */ s(A, {
		sx: {
			width: d ? "100%" : "auto",
			display: "flex",
			flexDirection: "column",
			gap: 1
		},
		children: [/* @__PURE__ */ o(w, {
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
		}), g.length > 0 ? /* @__PURE__ */ o(A, {
			sx: {
				display: "flex",
				flexWrap: "wrap",
				gap: .75
			},
			children: g.map((e) => /* @__PURE__ */ o(E, {
				label: e,
				size: "small",
				onDelete: u ? void 0 : () => _(g.filter((t) => t !== e))
			}, e))
		}) : null]
	});
}
// src/components/Textarea.tsx
function Kr({ label: e, name: t, placeholder: n, rows: r = 4, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(w, {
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
function qr({ label: e, name: t, value: n, defaultValue: r, onChange: i, error: a, helperText: s, required: c = !1, disabled: l = !1, fullWidth: u = !0 }) {
	return /* @__PURE__ */ o(w, {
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
var Jr = {
	neutral: "text.disabled",
	primary: "primary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Yr({ items: e }) {
	return /* @__PURE__ */ o(A, {
		sx: {
			display: "flex",
			flexDirection: "column"
		},
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return /* @__PURE__ */ s(A, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [/* @__PURE__ */ s(A, {
					sx: {
						display: "flex",
						flexDirection: "column",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ o(A, { sx: {
						width: 12,
						height: 12,
						borderRadius: "50%",
						mt: .75,
						bgcolor: Jr[t.tone ?? "primary"],
						flexShrink: 0
					} }), r ? null : /* @__PURE__ */ o(A, { sx: {
						width: 2,
						flex: 1,
						minHeight: 28,
						bgcolor: "divider",
						my: .5
					} })]
				}), /* @__PURE__ */ s(A, {
					sx: {
						pb: r ? 0 : 2.5,
						flex: 1
					},
					children: [/* @__PURE__ */ s(A, {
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
var Xr = {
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
function Zr({ open: e, message: t, title: n, tone: r = "info", variant: i = "filled", position: a = "bottom-right", durationMs: c = 4e3, onClose: l, actionLabel: u, onAction: d }) {
	return /* @__PURE__ */ o(Bt, {
		open: e,
		autoHideDuration: c,
		onClose: (e, t) => {
			t !== "clickaway" && l();
		},
		anchorOrigin: Xr[a],
		children: /* @__PURE__ */ s(S, {
			severity: r,
			variant: i,
			onClose: l,
			sx: {
				minWidth: 280,
				boxShadow: 3
			},
			action: u && d ? /* @__PURE__ */ o(k, {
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
var Qr = m(null), $r = {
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
function ei({ children: e, position: t = "bottom-right", maxToasts: n = 4 }) {
	let r = g(Qr), [i, c] = x([]), l = b(/* @__PURE__ */ new Map()), u = h((e) => {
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
	return r ? /* @__PURE__ */ o(a, { children: e }) : /* @__PURE__ */ s(Qr.Provider, {
		value: p,
		children: [e, i.length > 0 ? /* @__PURE__ */ o(A, {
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
				...$r[t]
			},
			children: i.map((e) => /* @__PURE__ */ s(S, {
				severity: e.tone ?? "info",
				variant: e.variant ?? "filled",
				onClose: () => u(e.id),
				sx: { boxShadow: 4 },
				action: e.actionLabel && e.onAction ? /* @__PURE__ */ o(k, {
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
function ti() {
	let e = g(Qr);
	if (!e) throw Error("useToast must be used inside ThemeProvider or ToastProvider.");
	return e;
}
// src/components/Tooltip.tsx
function ni({ content: e, placement: t = "top", children: n }) {
	return /* @__PURE__ */ o(Mt, {
		title: e,
		placement: t,
		arrow: !0,
		children: n
	});
}
// src/theme/presets.ts
function ri(e) {
	return e;
}
var ii = {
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
}, ai = {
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
function oi(e = {}) {
	let { mode: t = "light", themeName: n = "ocean", themeConfig: r } = e, a = r ?? ii[n], o = t === "dark", s = ai[a.radius ?? "rounded"], c = { ...i.textVariants }, l = a.typography?.textVariants;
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
	return O({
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
var si = oi({ mode: "light" }), ci = oi({ mode: "dark" });
// src/theme/ThemeProvider.tsx
function li({ children: e, themeName: t = "ocean", themeConfig: n, mode: r = "light", enableCssBaseline: i = !1 }) {
	let a = y(() => oi({
		mode: r,
		themeName: t,
		themeConfig: n
	}), [
		r,
		t,
		n
	]);
	return /* @__PURE__ */ s(ne, {
		theme: a,
		children: [i ? /* @__PURE__ */ o(Vt, {}) : null, /* @__PURE__ */ o(ei, { children: i ? /* @__PURE__ */ o(A, {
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
var ui = "0.1.3";
export { Zt as Accordion, Qt as Alert, $t as Autocomplete, nn as Avatar, on as AvatarGroup, ln as Badge, pn as Banner, mn as Breadcrumbs, Q as Button, gn as Card, _n as Checkbox, vn as CodeBlock, wn as ConfirmDialog, En as Container, Vn as DataTable, Hn as DateInput, Wn as Divider, Kn as Drawer, qn as DropdownMenu, jn as EmptyState, Jn as ErrorBoundary, Pn as ErrorState, Yn as FileUpload, Xn as FilterChips, Zn as Footer, rr as FormSection, ar as Grid, er as Heading, An as Icon, sr as IconButton, lr as Image, ur as Input, dr as KeyValueList, fr as Link, pr as List, Fn as LoadingOverlay, yn as Modal, mr as MultiSelect, hr as Navbar, gr as NotificationMenu, _r as NumberInput, vr as Pagination, yr as PasswordInput, xr as Popover, Cr as ProfileMenu, wr as Progress, Tr as RadioGroup, Dr as Rating, In as SearchInput, Ar as Section, jr as SegmentedControl, Mr as Select, Ir as Sidebar, Ln as Skeleton, Lr as Slider, zr as Spinner, Cn as Stack, Vr as StatCard, Hr as Stepper, nr as Surface, Ur as Switch, Wr as Tabs, Gr as TagInput, $n as Text, Kr as Textarea, li as ThemeProvider, qr as TimeInput, Yr as Timeline, Zr as Toast, ei as ToastProvider, ni as Tooltip, ui as UI_COMPONENTS_VERSION, e as colorTokens, oi as createAppTheme, ci as darkTheme, $ as defaultDataTableLabels, Rn as defaultDataTablePaginationLabels, Mn as defaultErrorStateLabels, ri as defineProjectTheme, Dn as iconRegistry, si as lightTheme, t as spacingTokens, n as textVariantTokens, ii as themePresets, i as tokens, r as typographyTokens, ti as useToast };

//# sourceMappingURL=index.js.map