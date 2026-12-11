"use client";
import { a as e, i as t, n, r, t as i } from "./tokens-C083OXcG.js";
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
import D from "@mui/material/Button";
import O from "@mui/material/CircularProgress";
import k from "@mui/material/Box";
import A from "@mui/material/IconButton";
import ne from "@mui/material/Breadcrumbs";
import j from "@mui/material/Link";
import re from "@mui/material/Card";
import ie from "@mui/material/CardActions";
import ae from "@mui/material/CardContent";
import oe from "@mui/material/Checkbox";
import M from "@mui/material/FormControlLabel";
import N from "@mui/material/Paper";
import P from "@mui/material/Dialog";
import se from "@mui/material/DialogActions";
import F from "@mui/material/DialogContent";
import ce from "@mui/material/DialogTitle";
import le from "@mui/material/Stack";
import I from "@mui/material/Container";
import { AddIcon as ue, BellIcon as L, CalendarIcon as R, CartIcon as de, ChartIcon as fe, CheckIcon as pe, ChevronDownIcon as z, ChevronLeftIcon as me, ChevronRightIcon as he, ChevronUpIcon as ge, ClockIcon as _e, CloseIcon as ve, ColumnsIcon as ye, CopyIcon as be, DashboardIcon as xe, DeleteIcon as Se, DownloadIcon as B, EditIcon as V, ErrorIcon as Ce, EyeIcon as we, EyeOffIcon as H, FilterIcon as Te, HeartIcon as U, HomeIcon as W, InfoIcon as Ee, InventoryIcon as De, LayersIcon as G, LockIcon as Oe, LogoutIcon as ke, MenuIcon as Ae, MoonIcon as je, MoreVerticalIcon as Me, OfferIcon as Ne, OrdersIcon as Pe, PaletteIcon as Fe, RefreshIcon as Ie, SearchIcon as Le, SettingsIcon as Re, ShieldIcon as ze, ShoppingBagIcon as Be, SparkleIcon as Ve, StarIcon as He, StorefrontIcon as Ue, SuccessIcon as We, SunIcon as Ge, TagIcon as Ke, UploadIcon as qe, UserIcon as Je, UsersIcon as Ye, WarningIcon as Xe } from "./icons/index.js";
import Ze from "@mui/material/Collapse";
import { ThemeProvider as Qe, alpha as K, createTheme as $e } from "@mui/material/styles";
import et from "@mui/material/Backdrop";
import tt from "@mui/material/InputAdornment";
import q from "@mui/material/Skeleton";
import J from "@mui/material/Menu";
import Y from "@mui/material/MenuItem";
import nt from "@mui/material/Table";
import rt from "@mui/material/TableBody";
import X from "@mui/material/TableCell";
import it from "@mui/material/TableContainer";
import at from "@mui/material/TableHead";
import ot from "@mui/material/TablePagination";
import Z from "@mui/material/TableRow";
import st from "@mui/material/TableSortLabel";
import Q from "@mui/material/Divider";
import ct from "@mui/material/Drawer";
import lt from "@mui/material/List";
import ut from "@mui/material/ListItem";
import dt from "@mui/material/ListItemAvatar";
import ft from "@mui/material/ListItemButton";
import pt from "@mui/material/ListItemText";
import mt from "@mui/material/FormControl";
import ht from "@mui/material/FormHelperText";
import gt from "@mui/material/InputLabel";
import _t from "@mui/material/Select";
import vt from "@mui/material/AppBar";
import yt from "@mui/material/Toolbar";
import bt from "@mui/material/Badge";
import xt from "@mui/material/Popover";
import St from "@mui/material/Pagination";
import Ct from "@mui/material/LinearProgress";
import wt from "@mui/material/FormLabel";
import Tt from "@mui/material/Radio";
import Et from "@mui/material/RadioGroup";
import Dt from "@mui/material/Rating";
import Ot from "@mui/material/ToggleButton";
import kt from "@mui/material/ToggleButtonGroup";
import At from "@mui/material/ListItemIcon";
import jt from "@mui/material/Tooltip";
import Mt from "@mui/material/Slider";
import Nt from "@mui/material/Step";
import Pt from "@mui/material/StepLabel";
import Ft from "@mui/material/Stepper";
import It from "@mui/material/Switch";
import Lt from "@mui/material/Tab";
import Rt from "@mui/material/Tabs";
import zt from "@mui/material/Snackbar";
import Bt from "@mui/material/CssBaseline";
// src/components/icons.tsx
function Vt() {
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
function Ht() {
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
function Ut({ off: e = !1 }) {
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
function Wt() {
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
function Gt() {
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
function Kt() {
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
function qt() {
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
function Xt({ items: e, allowMultiple: t = !1 }) {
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
			expandIcon: /* @__PURE__ */ o(Wt, {}),
			children: /* @__PURE__ */ o(d, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: e.title
			})
		}), /* @__PURE__ */ o(l, { children: e.content })]
	}, e.id)) });
}
// src/components/Alert.tsx
function Zt({ title: e, message: t, tone: n = "info", onClose: r }) {
	return /* @__PURE__ */ s(S, {
		severity: n,
		onClose: r,
		variant: "outlined",
		children: [e ? /* @__PURE__ */ o(C, { children: e }) : null, t]
	});
}
// src/components/Autocomplete.tsx
function Qt({ label: e, options: t, value: n, defaultValue: r = "", placeholder: i = "Type to search...", onChange: a, error: s, helperText: c, disabled: l = !1, fullWidth: u = !0 }) {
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
var $t = {
	sm: 32,
	md: 40,
	lg: 56
};
function en(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function tn({ name: e, src: t, size: n = "md" }) {
	let r = $t[n];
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
		children: en(e)
	});
}
// src/components/AvatarGroup.tsx
var nn = {
	sm: 32,
	md: 40,
	lg: 52
};
function rn(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function an({ avatars: e, max: t = 4, size: n = "md" }) {
	let r = nn[n];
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
			children: rn(e.name)
		}, `${e.name}-${t}`))
	});
}
// src/components/Badge.tsx
var on = {
	neutral: "default",
	primary: "primary",
	success: "success",
	warning: "warning",
	error: "error",
	info: "info"
};
function sn({ label: e, tone: t = "neutral", variant: n = "solid", size: r = "sm" }) {
	return /* @__PURE__ */ o(E, {
		label: e,
		color: on[t],
		size: r === "sm" ? "small" : "medium",
		variant: n === "outlined" ? "outlined" : "filled",
		sx: n === "soft" ? {
			opacity: .9,
			fontWeight: 600
		} : { fontWeight: 600 }
	});
}
// src/components/Button.tsx
var cn = {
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
}, ln = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function $({ children: e, variant: t = "primary", size: n = "md", fullWidth: r = !1, loading: i = !1, disabled: a = !1, type: s = "button", onClick: c }) {
	let l = cn[t];
	return /* @__PURE__ */ o(D, {
		type: s,
		variant: l.variant,
		color: l.color,
		size: ln[n],
		fullWidth: r,
		disabled: a || i,
		onClick: c,
		startIcon: i ? /* @__PURE__ */ o(O, {
			size: 16,
			color: "inherit"
		}) : void 0,
		children: e
	});
}
// src/components/Banner.tsx
var un = {
	primary: "primary.main",
	info: "info.main",
	warning: "warning.main"
};
function dn({ message: e, tone: t = "primary", actionLabel: n, onAction: r, onDismiss: i }) {
	return /* @__PURE__ */ s(k, {
		sx: {
			bgcolor: un[t],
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
			n && r ? /* @__PURE__ */ o($, {
				variant: "secondary",
				size: "sm",
				onClick: r,
				children: n
			}) : null,
			i ? /* @__PURE__ */ o(A, {
				"aria-label": "Dismiss announcement",
				onClick: i,
				size: "small",
				sx: {
					color: "inherit",
					position: "absolute",
					right: 8
				},
				children: /* @__PURE__ */ o(Ht, {})
			}) : null
		]
	});
}
// src/components/Breadcrumbs.tsx
function fn({ items: e }) {
	return /* @__PURE__ */ o(ne, {
		"aria-label": "breadcrumb",
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return r || !t.href ? /* @__PURE__ */ o(d, {
				color: r ? "text.primary" : "text.secondary",
				variant: "body2",
				sx: { fontWeight: r ? 600 : 400 },
				children: t.label
			}, t.label + n) : /* @__PURE__ */ o(j, {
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
var pn = {
	sm: 2,
	md: 3,
	lg: 4
};
function mn({ title: e, subtitle: t, description: n, elevated: r = !1, padding: a = "md", actions: c, children: l }) {
	let u = pn[a];
	return /* @__PURE__ */ s(re, {
		elevation: r ? 3 : 0,
		sx: (e) => {
			let t = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return { boxShadow: r ? t.lg : t.sm };
		},
		children: [/* @__PURE__ */ s(ae, {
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
				l ? /* @__PURE__ */ o(k, {
					sx: { mt: e || n ? 1 : 0 },
					children: l
				}) : null
			]
		}), c ? /* @__PURE__ */ o(ie, {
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
function hn({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(M, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(oe, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/CodeBlock.tsx
function gn({ code: e, language: t, title: n, showCopy: r = !0 }) {
	let [a, c] = x(!1);
	async function l() {
		try {
			await navigator.clipboard.writeText(e), c(!0), setTimeout(() => c(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(N, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: [n || t || r ? /* @__PURE__ */ s(k, {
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
			}), r ? /* @__PURE__ */ o(D, {
				size: "small",
				variant: "text",
				onClick: l,
				children: a ? "Copied" : "Copy"
			}) : null]
		}) : null, /* @__PURE__ */ o(k, {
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
function _n({ open: e, onClose: t, title: n, description: r, size: i = "sm", actions: a, children: c }) {
	return /* @__PURE__ */ s(P, {
		open: e,
		onClose: t,
		maxWidth: i,
		fullWidth: !0,
		children: [
			n ? /* @__PURE__ */ o(ce, { children: n }) : null,
			/* @__PURE__ */ s(F, {
				dividers: !!n,
				children: [r ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 2 },
					children: r
				}) : null, c]
			}),
			a ? /* @__PURE__ */ o(se, { children: a }) : null
		]
	});
}
// src/components/Stack.tsx
var vn = {
	xs: .5,
	sm: 1,
	md: 2,
	lg: 3,
	xl: 4
}, yn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	stretch: "stretch"
}, bn = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	between: "space-between"
};
function xn({ children: e, direction: t = "column", gap: n = "md", align: r = "stretch", justify: i = "start", wrap: a = !1 }) {
	return /* @__PURE__ */ o(le, {
		direction: t,
		spacing: vn[n],
		sx: {
			alignItems: yn[r],
			justifyContent: bn[i],
			flexWrap: a ? "wrap" : "nowrap"
		},
		children: e
	});
}
// src/components/ConfirmDialog.tsx
function Sn({ open: e, onClose: t, onConfirm: n, title: r, message: i, confirmLabel: a = "Confirm", cancelLabel: c = "Cancel", tone: l = "primary", loading: u = !1 }) {
	return /* @__PURE__ */ o(_n, {
		open: e,
		onClose: t,
		title: r,
		size: "sm",
		actions: /* @__PURE__ */ s(xn, {
			direction: "row",
			gap: "sm",
			children: [/* @__PURE__ */ o($, {
				variant: "ghost",
				onClick: t,
				disabled: u,
				children: c
			}), /* @__PURE__ */ o($, {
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
var Cn = {
	none: 0,
	sm: 2,
	md: 4,
	lg: 6
};
function wn({ children: e, maxWidth: t = "lg", padding: n = "md" }) {
	return /* @__PURE__ */ o(I, {
		maxWidth: t,
		sx: { py: Cn[n] },
		children: e
	});
}
// src/components/Icon.tsx
var Tn = {
	add: ue,
	bell: L,
	calendar: R,
	cart: de,
	chart: fe,
	check: pe,
	"chevron-down": z,
	"chevron-left": me,
	"chevron-right": he,
	"chevron-up": ge,
	clock: _e,
	close: ve,
	columns: ye,
	copy: be,
	dashboard: xe,
	delete: Se,
	download: B,
	edit: V,
	error: Ce,
	eye: we,
	"eye-off": H,
	filter: Te,
	heart: U,
	home: W,
	info: Ee,
	inventory: De,
	layers: G,
	lock: Oe,
	logout: ke,
	menu: Ae,
	moon: je,
	"more-vertical": Me,
	offer: Ne,
	orders: Pe,
	palette: Fe,
	refresh: Ie,
	search: Le,
	settings: Re,
	shield: ze,
	"shopping-bag": Be,
	sparkle: Ve,
	star: He,
	storefront: Ue,
	success: We,
	sun: Ge,
	tag: Ke,
	upload: qe,
	user: Je,
	users: Ye,
	warning: Xe
}, En = {
	xs: 14,
	sm: 18,
	md: 20,
	lg: 26
}, Dn = {
	inherit: "inherit",
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function On({ name: e, icon: t, size: n = "md", tone: r = "inherit", label: i }) {
	let a = t ?? (e ? Tn[e] : null);
	return a ? /* @__PURE__ */ o(k, {
		component: "span",
		"aria-hidden": !i || void 0,
		"aria-label": i,
		sx: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			color: Dn[r],
			lineHeight: 0,
			flexShrink: 0
		},
		children: /* @__PURE__ */ o(a, { sx: { fontSize: En[n] } })
	}) : null;
}
// src/components/EmptyState.tsx
function kn({ title: e, description: t, actionLabel: n, onAction: r, secondaryActionLabel: i, onSecondaryAction: a, icon: c = "inventory", compact: l = !1 }) {
	let u = typeof c == "string" ? /* @__PURE__ */ o(On, {
		name: c,
		size: "lg",
		tone: "primary"
	}) : c;
	return /* @__PURE__ */ s(k, {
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
			u ? /* @__PURE__ */ o(k, {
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
			n && r || i && a ? /* @__PURE__ */ s(k, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [i && a ? /* @__PURE__ */ o($, {
					variant: "outlined",
					size: "sm",
					onClick: a,
					children: i
				}) : null, n && r ? /* @__PURE__ */ o($, {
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
var An = {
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
function jn({ variant: e = "generic", title: t, message: n, errorCode: r, technicalDetails: a, retryLabel: c = "Try Again", onRetry: l, retrying: u = !1, secondaryActionLabel: f, onSecondaryAction: p, compact: m = !1 }) {
	let [h, g] = x(!1), [_, v] = x(!1), y = An[e];
	async function b() {
		if (a) try {
			await navigator.clipboard.writeText(a), v(!0), setTimeout(() => v(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(N, {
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
			/* @__PURE__ */ o(k, {
				sx: (e) => ({
					width: 52,
					height: 52,
					borderRadius: "50%",
					bgcolor: K(e.palette.error.main, .1),
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}),
				children: /* @__PURE__ */ o(On, {
					name: y.icon,
					size: "lg",
					tone: "error"
				})
			}),
			r === void 0 ? null : /* @__PURE__ */ o(E, {
				label: `Error ${r}`,
				size: "small",
				color: "error",
				variant: "outlined"
			}),
			/* @__PURE__ */ o(d, {
				variant: "h6",
				sx: { fontWeight: 600 },
				children: t ?? y.title
			}),
			/* @__PURE__ */ o(d, {
				variant: "body2",
				color: "text.secondary",
				sx: { maxWidth: 460 },
				children: n ?? y.message
			}),
			l || f && p || a ? /* @__PURE__ */ s(k, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [
					l ? /* @__PURE__ */ o($, {
						variant: "primary",
						size: "sm",
						loading: u,
						onClick: l,
						children: c
					}) : null,
					f && p ? /* @__PURE__ */ o($, {
						variant: "outlined",
						size: "sm",
						onClick: p,
						children: f
					}) : null,
					a ? /* @__PURE__ */ o($, {
						variant: "ghost",
						size: "sm",
						onClick: () => g((e) => !e),
						children: h ? "Hide technical details" : "Show technical details"
					}) : null
				]
			}) : null,
			a ? /* @__PURE__ */ o(Ze, {
				in: h,
				sx: {
					width: "100%",
					maxWidth: 640
				},
				children: /* @__PURE__ */ s(k, {
					sx: {
						mt: 1.5,
						border: 1,
						borderColor: "divider",
						borderRadius: 2,
						textAlign: "left",
						overflow: "hidden",
						bgcolor: "action.hover"
					},
					children: [/* @__PURE__ */ s(k, {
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
							children: "Technical Diagnostics"
						}), /* @__PURE__ */ o($, {
							variant: "ghost",
							size: "sm",
							onClick: b,
							children: _ ? "Copied" : "Copy"
						})]
					}), /* @__PURE__ */ o(k, {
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
function Mn({ loading: e, label: t = "Loading...", description: n, fullScreen: r = !1, blur: i = !0, children: c }) {
	let l = /* @__PURE__ */ s(k, {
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
			/* @__PURE__ */ o(O, {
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
	return r ? /* @__PURE__ */ s(a, { children: [c, /* @__PURE__ */ o(et, {
		open: e,
		sx: {
			zIndex: 1500,
			backdropFilter: i ? "blur(3px)" : void 0
		},
		children: l
	})] }) : /* @__PURE__ */ s(k, {
		sx: { position: "relative" },
		children: [c, e ? /* @__PURE__ */ o(k, {
			sx: (e) => ({
				position: "absolute",
				inset: 0,
				zIndex: 10,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				bgcolor: K(e.palette.background.paper, .72),
				backdropFilter: i ? "blur(2px)" : void 0,
				borderRadius: "inherit"
			}),
			children: l
		}) : null]
	});
}
// src/components/SearchInput.tsx
function Nn({ placeholder: e = "Search...", value: t, defaultValue: n = "", onChange: r, onSearch: i, disabled: a = !1, fullWidth: s = !0 }) {
	let [c, l] = x(n), u = t === void 0 ? c : t;
	function d(e) {
		t === void 0 && l(e), r?.(e);
	}
	return /* @__PURE__ */ o(w, {
		type: "search",
		placeholder: e,
		value: u,
		onChange: (e) => d(e.target.value),
		onKeyDown: (e) => {
			e.key === "Enter" && i?.(u);
		},
		disabled: a,
		fullWidth: s,
		size: "small",
		slotProps: { input: {
			startAdornment: /* @__PURE__ */ o(tt, {
				position: "start",
				children: /* @__PURE__ */ o(Vt, {})
			}),
			endAdornment: u ? /* @__PURE__ */ o(tt, {
				position: "end",
				children: /* @__PURE__ */ o(A, {
					"aria-label": "Clear search",
					onClick: () => {
						d(""), i?.("");
					},
					edge: "end",
					size: "small",
					disabled: a,
					children: /* @__PURE__ */ o(Ht, {})
				})
			}) : void 0
		} }
	});
}
// src/components/Skeleton.tsx
function Pn({ variant: e = "rect", width: t = "100%", height: n = 20, lines: r = 3, rows: i = 5, columns: a = 4, count: c = 3, animated: l = !0 }) {
	let u = l ? "wave" : !1;
	return e === "paragraph" ? /* @__PURE__ */ o(k, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1,
			width: t
		},
		children: Array.from({ length: r }).map((e, t) => /* @__PURE__ */ o(q, {
			variant: "text",
			animation: u,
			height: 18,
			width: t === r - 1 ? "68%" : "100%"
		}, t))
	}) : e === "profile" ? /* @__PURE__ */ s(k, {
		sx: {
			display: "flex",
			alignItems: "center",
			gap: 1.5,
			width: t
		},
		children: [/* @__PURE__ */ o(q, {
			variant: "circular",
			animation: u,
			width: 44,
			height: 44
		}), /* @__PURE__ */ s(k, {
			sx: {
				flex: 1,
				display: "flex",
				flexDirection: "column",
				gap: .5
			},
			children: [/* @__PURE__ */ o(q, {
				variant: "text",
				animation: u,
				width: "45%",
				height: 20
			}), /* @__PURE__ */ o(q, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 16
			})]
		})]
	}) : e === "stats" ? /* @__PURE__ */ o(k, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(N, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2
			},
			children: [
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "55%",
					height: 16
				}),
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "40%",
					height: 36,
					sx: { my: .5 }
				}),
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "70%",
					height: 14
				})
			]
		}, t))
	}) : e === "card" ? /* @__PURE__ */ o(k, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(N, {
			variant: "outlined",
			sx: {
				p: 2.5,
				borderRadius: 2.5
			},
			children: [
				/* @__PURE__ */ o(q, {
					variant: "rounded",
					animation: u,
					height: 130,
					sx: { mb: 2 }
				}),
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "65%",
					height: 24
				}),
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "95%",
					height: 18
				}),
				/* @__PURE__ */ o(q, {
					variant: "text",
					animation: u,
					width: "75%",
					height: 18
				})
			]
		}, t))
	}) : e === "list" ? /* @__PURE__ */ o(N, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(k, {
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
				/* @__PURE__ */ o(q, {
					variant: "circular",
					animation: u,
					width: 36,
					height: 36
				}),
				/* @__PURE__ */ s(k, {
					sx: { flex: 1 },
					children: [/* @__PURE__ */ o(q, {
						variant: "text",
						animation: u,
						width: "40%",
						height: 20
					}), /* @__PURE__ */ o(q, {
						variant: "text",
						animation: u,
						width: "65%",
						height: 16
					})]
				}),
				/* @__PURE__ */ o(q, {
					variant: "rounded",
					animation: u,
					width: 56,
					height: 22
				})
			]
		}, t))
	}) : e === "table" ? /* @__PURE__ */ s(N, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: [/* @__PURE__ */ o(k, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: 1,
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(q, {
				variant: "text",
				animation: u,
				width: "70%",
				height: 20
			}, t))
		}), Array.from({ length: i }).map((e, t) => /* @__PURE__ */ o(k, {
			sx: {
				px: 2,
				py: 1.5,
				borderBottom: +(t < i - 1),
				borderColor: "divider",
				display: "grid",
				gap: 2,
				gridTemplateColumns: `repeat(${a}, minmax(0, 1fr))`
			},
			children: Array.from({ length: a }).map((e, t) => /* @__PURE__ */ o(q, {
				variant: "text",
				animation: u,
				height: 18
			}, t))
		}, t))]
	}) : /* @__PURE__ */ o(q, {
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
function Fn(e) {
	let t = e == null ? "" : String(e);
	return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
}
function In(e, t, n) {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i);
}
function Ln({ title: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingOverlay: c = !1, loadingText: l = "Refreshing data...", error: u = null, errorDetails: f, onRetry: p, emptyMessage: m = "No records found.", emptyState: h, searchable: g = !1, searchPlaceholder: _ = "Filter rows...", exportable: v = !1, exportFileName: b = "export", selectable: S = !1, selectedKeys: C, onSelectionChange: ee, bulkActions: w = [], rowActions: T, columnToggle: te = !1, densityToggle: E = !1, density: O = "comfortable", pageSize: ne = 10, pageSizeOptions: j, striped: re = !1, stickyHeader: ie = !1, toolbarActions: ae, onRowClick: M }) {
	let [P, se] = x(""), [F, ce] = x(null), [le, I] = x("asc"), [ue, L] = x(0), [R, de] = x(ne), [fe, pe] = x(O), [z, me] = x(() => t.filter((e) => e.hidden).map((e) => e.key)), [he, ge] = x([]), [_e, ve] = x(null), [ye, be] = x(null), [xe, Se] = x(null), B = C === void 0 ? he : C, V = y(() => t.filter((e) => !z.includes(e.key)), [t, z]);
	function Ce(e) {
		return typeof r == "function" ? r(e) : String(e[r]);
	}
	let we = y(() => {
		let e = P.trim().toLowerCase();
		return e ? n.filter((n) => t.some((t) => {
			let r = n[t.key];
			return r != null && String(r).toLowerCase().includes(e);
		})) : n;
	}, [
		n,
		t,
		P
	]), H = y(() => F ? [...we].sort((e, t) => {
		let n = e[F], r = t[F];
		if (n === r) return 0;
		if (n == null) return 1;
		if (r == null) return -1;
		let i = typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r));
		return le === "asc" ? i : -i;
	}) : we, [
		we,
		F,
		le
	]), Te = y(() => {
		if (R <= 0) return H;
		let e = ue * R;
		return H.slice(e, e + R);
	}, [
		H,
		ue,
		R
	]), U = y(() => n.filter((e) => {
		let t = typeof r == "function" ? r(e) : String(e[r]);
		return B.includes(t);
	}), [
		n,
		B,
		r
	]);
	function W(e) {
		C === void 0 && ge(e);
		let t = n.filter((t) => e.includes(Ce(t)));
		ee?.(e, t);
	}
	function Ee(e) {
		F === e ? I((e) => e === "asc" ? "desc" : "asc") : (ce(e), I("asc")), L(0);
	}
	function De(e) {
		let t = U.length > 0 ? U : H;
		if (e === "csv") {
			let e = V.map((e) => Fn(e.label)).join(","), n = t.map((e) => V.map((t) => {
				let n = e[t.key];
				return Fn(t.exportValue ? t.exportValue(n, e) : n);
			}).join(","));
			In(`${b}.csv`, [e, ...n].join("\n"), "text/csv;charset=utf-8;");
		} else {
			let e = t.map((e) => {
				let t = {};
				return V.forEach((n) => {
					let r = e[n.key];
					t[n.key] = n.exportValue ? n.exportValue(r, e) : r;
				}), t;
			});
			In(`${b}.json`, JSON.stringify(e, null, 2), "application/json;charset=utf-8;");
		}
		ve(null);
	}
	let G = Te.map(Ce), Oe = G.length > 0 && G.every((e) => B.includes(e)), ke = G.some((e) => B.includes(e)) && !Oe, Ae = !!e || g || v || te || E || !!ae, je = j && j.length > 0 ? j : Array.from(/* @__PURE__ */ new Set([
		R,
		10,
		25,
		50
	])).sort((e, t) => e - t), Me = V.length + +!!S + +!!T;
	return /* @__PURE__ */ s(N, {
		variant: "outlined",
		sx: {
			overflow: "hidden",
			borderRadius: 2
		},
		children: [
			Ae ? /* @__PURE__ */ s(k, {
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
				children: [/* @__PURE__ */ s(k, {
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
					}) : null, g ? /* @__PURE__ */ o(k, {
						sx: {
							flex: 1,
							maxWidth: 360
						},
						children: /* @__PURE__ */ o(Nn, {
							placeholder: _,
							value: P,
							onChange: (e) => {
								se(e), L(0);
							}
						})
					}) : null]
				}), /* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						ae,
						E ? /* @__PURE__ */ o(D, {
							size: "small",
							variant: "outlined",
							onClick: () => pe((e) => e === "comfortable" ? "compact" : "comfortable"),
							children: fe === "compact" ? "Comfortable" : "Compact"
						}) : null,
						te ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(D, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(Yt, {}),
							onClick: (e) => be(e.currentTarget),
							children: "Columns"
						}), /* @__PURE__ */ o(J, {
							anchorEl: ye,
							open: !!ye,
							onClose: () => be(null),
							children: t.map((e) => {
								let n = !z.includes(e.key);
								return /* @__PURE__ */ s(Y, {
									onClick: () => {
										me((r) => n ? r.length < t.length - 1 ? [...r, e.key] : r : r.filter((t) => t !== e.key));
									},
									children: [/* @__PURE__ */ o(oe, {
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
						v ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(D, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(qt, {}),
							disabled: H.length === 0,
							onClick: (e) => ve(e.currentTarget),
							children: U.length > 0 ? `Export (${U.length})` : "Export"
						}), /* @__PURE__ */ s(J, {
							anchorEl: _e,
							open: !!_e,
							onClose: () => ve(null),
							children: [/* @__PURE__ */ o(Y, {
								onClick: () => De("csv"),
								children: "Export as CSV"
							}), /* @__PURE__ */ o(Y, {
								onClick: () => De("json"),
								children: "Export as JSON"
							})]
						})] }) : null
					]
				})]
			}) : null,
			S && U.length > 0 ? /* @__PURE__ */ s(k, {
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
				children: [/* @__PURE__ */ s(d, {
					variant: "body2",
					sx: { fontWeight: 600 },
					children: [U.length, " selected"]
				}), /* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [w.map((e, t) => /* @__PURE__ */ o(D, {
						size: "small",
						variant: e.tone === "outlined" ? "outlined" : "contained",
						color: e.tone === "danger" ? "error" : "primary",
						onClick: () => e.onClick(U),
						children: e.label
					}, `${e.label}-${t}`)), /* @__PURE__ */ o(D, {
						size: "small",
						variant: "text",
						onClick: () => W([]),
						children: "Clear"
					})]
				})]
			}) : null,
			/* @__PURE__ */ o(Mn, {
				loading: c,
				label: l,
				children: /* @__PURE__ */ o(it, {
					sx: ie ? { maxHeight: 460 } : void 0,
					children: /* @__PURE__ */ s(nt, {
						stickyHeader: ie,
						size: fe === "compact" ? "small" : "medium",
						children: [/* @__PURE__ */ o(at, { children: /* @__PURE__ */ s(Z, { children: [
							S ? /* @__PURE__ */ o(X, {
								padding: "checkbox",
								sx: { bgcolor: "background.paper" },
								children: /* @__PURE__ */ o(oe, {
									size: "small",
									indeterminate: ke,
									checked: Oe,
									onChange: (e) => {
										e.target.checked ? W(Array.from(/* @__PURE__ */ new Set([...B, ...G]))) : W(B.filter((e) => !G.includes(e)));
									}
								})
							}) : null,
							V.map((e) => /* @__PURE__ */ o(X, {
								align: e.align ?? "left",
								sx: {
									width: e.width,
									fontWeight: 600,
									bgcolor: "background.paper"
								},
								children: e.sortable ? /* @__PURE__ */ o(st, {
									active: F === e.key,
									direction: F === e.key ? le : "asc",
									onClick: () => Ee(e.key),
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
						] }) }), /* @__PURE__ */ o(rt, { children: i ? Array.from({ length: Math.min(R, 5) }).map((e, t) => /* @__PURE__ */ o(Z, { children: /* @__PURE__ */ o(X, {
							colSpan: Me,
							children: /* @__PURE__ */ o(Pn, {
								variant: "text",
								height: 22
							})
						}) }, `skeleton-${t}`)) : u ? /* @__PURE__ */ o(Z, { children: /* @__PURE__ */ o(X, {
							colSpan: Me,
							sx: { p: 0 },
							children: /* @__PURE__ */ o(jn, {
								compact: !0,
								variant: "server",
								title: "Unable to load table data",
								message: u,
								technicalDetails: f,
								onRetry: p
							})
						}) }) : Te.length === 0 ? /* @__PURE__ */ o(Z, { children: /* @__PURE__ */ o(X, {
							colSpan: Me,
							sx: { p: 0 },
							children: P.trim() ? /* @__PURE__ */ o(kn, {
								compact: !0,
								icon: "search",
								title: "No matching results",
								description: `No records matched "${P.trim()}". Try clearing or adjusting your search.`,
								actionLabel: "Clear Search",
								onAction: () => {
									se(""), L(0);
								}
							}) : /* @__PURE__ */ o(kn, {
								compact: !0,
								icon: h?.icon ?? "inventory",
								title: h?.title ?? m,
								description: h?.description,
								actionLabel: h?.actionLabel,
								onAction: h?.onAction,
								secondaryActionLabel: h?.secondaryActionLabel,
								onSecondaryAction: h?.onSecondaryAction
							})
						}) }) : Te.map((e, t) => {
							let n = Ce(e), r = B.includes(n), i = T ? T(e) : [];
							return /* @__PURE__ */ s(Z, {
								hover: !!M,
								selected: r,
								onClick: M ? () => M(e) : void 0,
								sx: {
									cursor: M ? "pointer" : "default",
									bgcolor: re && !r && t % 2 == 1 ? "action.hover" : void 0
								},
								children: [
									S ? /* @__PURE__ */ o(X, {
										padding: "checkbox",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ o(oe, {
											size: "small",
											checked: r,
											onChange: (e) => {
												e.target.checked ? W([...B, n]) : W(B.filter((e) => e !== n));
											}
										})
									}) : null,
									V.map((t) => {
										let n = e[t.key];
										return /* @__PURE__ */ o(X, {
											align: t.align ?? "left",
											children: t.render ? t.render(n, e) : n == null ? "—" : String(n)
										}, t.key);
									}),
									T ? /* @__PURE__ */ o(X, {
										align: "right",
										onClick: (e) => e.stopPropagation(),
										children: i.length > 0 ? /* @__PURE__ */ o(A, {
											"aria-label": "Row actions",
											size: "small",
											onClick: (e) => Se({
												anchor: e.currentTarget,
												actions: i
											}),
											children: /* @__PURE__ */ o(Jt, {})
										}) : null
									}) : null
								]
							}, n);
						}) })]
					})
				})
			}),
			xe ? /* @__PURE__ */ o(J, {
				anchorEl: xe.anchor,
				open: !0,
				onClose: () => Se(null),
				children: xe.actions.map((e, t) => /* @__PURE__ */ o(Y, {
					disabled: e.disabled,
					sx: e.tone === "danger" ? { color: "error.main" } : void 0,
					onClick: () => {
						Se(null), e.onClick();
					},
					children: e.label
				}, `${e.label}-${t}`))
			}) : null,
			!u && R > 0 && H.length > 0 ? /* @__PURE__ */ o(ot, {
				component: "div",
				count: H.length,
				page: ue,
				onPageChange: (e, t) => L(t),
				rowsPerPage: R,
				rowsPerPageOptions: je,
				onRowsPerPageChange: (e) => {
					de(parseInt(e.target.value, 10)), L(0);
				}
			}) : null
		]
	});
}
// src/components/DateInput.tsx
function Rn({ label: e, name: t, value: n, defaultValue: r, min: i, max: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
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
var zn = {
	sm: 1.5,
	md: 3,
	lg: 5
};
function Bn({ label: e, spacing: t = "md" }) {
	return /* @__PURE__ */ o(Q, {
		sx: { my: zn[t] },
		children: e ? /* @__PURE__ */ o(d, {
			variant: "caption",
			color: "text.secondary",
			children: e
		}) : null
	});
}
// src/components/Drawer.tsx
var Vn = {
	sm: 320,
	md: 420,
	lg: 560
};
function Hn({ open: e, onClose: t, title: n, anchor: r = "right", width: i = "md", actions: c, children: l }) {
	return /* @__PURE__ */ o(ct, {
		anchor: r,
		open: e,
		onClose: t,
		children: /* @__PURE__ */ s(k, {
			sx: {
				width: {
					xs: "100vw",
					sm: Vn[i]
				},
				height: "100%",
				display: "flex",
				flexDirection: "column"
			},
			children: [
				/* @__PURE__ */ s(k, {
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
					}), /* @__PURE__ */ o(A, {
						"aria-label": "Close drawer",
						onClick: t,
						size: "small",
						children: /* @__PURE__ */ o(Ht, {})
					})]
				}),
				/* @__PURE__ */ o(Q, {}),
				/* @__PURE__ */ o(k, {
					sx: {
						p: 2.5,
						flex: 1,
						overflowY: "auto"
					},
					children: l
				}),
				c ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Q, {}), /* @__PURE__ */ o(k, {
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
function Un({ trigger: e, items: t }) {
	let [n, r] = x(null);
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(k, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => r(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(J, {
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
var Wn = class extends f {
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
			return /* @__PURE__ */ o(jn, {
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
function Gn({ label: e = "Upload files", accept: t, multiple: n = !1, helperText: r, error: i, disabled: a = !1, onFilesChange: c }) {
	let l = b(null), [u, f] = x([]);
	function p(e) {
		if (!e) return;
		let t = Array.from(e);
		f(t), c?.(t);
	}
	return /* @__PURE__ */ s(k, {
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
			/* @__PURE__ */ s(k, {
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
					/* @__PURE__ */ o(Gt, {}),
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
			u.length > 0 ? /* @__PURE__ */ o(k, {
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
function Kn({ options: e, value: t, defaultValue: n = [], multiple: r = !0, onChange: i }) {
	let [a, s] = x(n), c = t === void 0 ? a : t;
	function l(e) {
		let n = c.includes(e), a;
		a = r ? n ? c.filter((t) => t !== e) : [...c, e] : n ? [] : [e], t === void 0 && s(a), i?.(a);
	}
	return /* @__PURE__ */ o(k, {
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
function qn({ brand: e, description: t, columns: n = [], copyright: r, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(k, {
		component: "footer",
		sx: {
			bgcolor: "background.paper",
			borderTop: 1,
			borderColor: "divider",
			py: 5
		},
		children: /* @__PURE__ */ s(I, {
			maxWidth: !i && "lg",
			children: [/* @__PURE__ */ s(k, {
				sx: {
					display: "grid",
					gap: 4,
					gridTemplateColumns: {
						xs: "1fr",
						md: n.length > 0 ? "1.4fr repeat(auto-fit, minmax(140px, 1fr))" : "1fr"
					}
				},
				children: [e || t ? /* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [e ? /* @__PURE__ */ o(k, {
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
				}) : null, n.map((e) => /* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: e.title
					}), e.links.map((e) => /* @__PURE__ */ o(j, {
						href: e.href,
						underline: "hover",
						color: "text.secondary",
						sx: { fontSize: "0.875rem" },
						children: e.label
					}, e.href + e.label))]
				}, e.title))]
			}), r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Q, { sx: { my: 3 } }), /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: r
			})] }) : null]
		})
	});
}
// src/components/Text.tsx
var Jn = {
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Yn({ children: e, variant: t = "body", tone: i = "default", align: a = "left", truncate: s = !1, as: c }) {
	let l = n[t], u = c ?? l.defaultElement;
	return /* @__PURE__ */ o(d, {
		component: u,
		align: a,
		noWrap: s,
		sx: (e) => {
			let n = e.tokens?.textVariants[t] ?? l, a = e.tokens?.typography.fontFamily.mono ?? r.fontFamily.mono;
			return {
				margin: 0,
				color: Jn[i],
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
function Xn({ children: e, variant: t = "h2", tone: n = "default", align: r = "left", as: i }) {
	return /* @__PURE__ */ o(Yn, {
		variant: t,
		tone: n,
		align: r,
		as: i,
		children: e
	});
}
// src/components/Surface.tsx
var Zn = {
	none: 0,
	sm: 2,
	md: 3,
	lg: 4
};
function Qn({ children: e, variant: t = "outlined", padding: n = "md", radius: r = "md" }) {
	return /* @__PURE__ */ o(N, {
		variant: t === "outlined" ? "outlined" : "elevation",
		elevation: t === "elevated" ? 2 : 0,
		sx: (e) => {
			let a = e.tokens?.spacing.radii ?? i.spacing.radii, o = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return {
				p: Zn[n],
				borderRadius: `${a[r]}px`,
				boxShadow: t === "elevated" ? o.md : "none"
			};
		},
		children: e
	});
}
// src/components/FormSection.tsx
function $n({ title: e, description: t, children: n, actions: r }) {
	return /* @__PURE__ */ o(Qn, {
		variant: "outlined",
		padding: "lg",
		children: /* @__PURE__ */ s(xn, {
			gap: "md",
			children: [
				e || t ? /* @__PURE__ */ s(xn, {
					gap: "xs",
					children: [e ? /* @__PURE__ */ o(Xn, {
						variant: "h4",
						children: e
					}) : null, t ? /* @__PURE__ */ o(Yn, {
						variant: "body-sm",
						tone: "muted",
						children: t
					}) : null]
				}) : null,
				/* @__PURE__ */ o(xn, {
					gap: "md",
					children: n
				}),
				r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Q, {}), /* @__PURE__ */ o(k, {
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
var er = {
	sm: 1.5,
	md: 2.5,
	lg: 4
};
function tr({ children: e, columns: t = 3, gap: n = "md" }) {
	return /* @__PURE__ */ o(k, {
		sx: {
			display: "grid",
			gap: er[n],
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
var nr = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function rr({ label: e, icon: t, variant: n = "ghost", size: r = "md", disabled: i = !1, onClick: a }) {
	return /* @__PURE__ */ o(A, {
		"aria-label": e,
		size: nr[r],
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
var ir = {
	none: "0px",
	sm: "6px",
	md: "10px",
	lg: "16px",
	circle: "9999px"
};
function ar({ src: e, alt: t, aspectRatio: n = "auto", fit: r = "cover", radius: i = "md", caption: a }) {
	return /* @__PURE__ */ s(k, {
		component: "figure",
		sx: {
			m: 0,
			width: "100%"
		},
		children: [/* @__PURE__ */ o(k, {
			component: "img",
			src: e,
			alt: t,
			sx: {
				display: "block",
				width: "100%",
				aspectRatio: n === "auto" ? void 0 : n,
				objectFit: r,
				borderRadius: ir[i]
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
function or({ label: e, name: t, type: n = "text", placeholder: r, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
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
function sr({ items: e, columns: t = 1, divided: n = !0 }) {
	return /* @__PURE__ */ o(N, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(k, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					sm: t === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr"
				}
			},
			children: e.map((r, i) => /* @__PURE__ */ s(k, {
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
function cr({ href: e, children: t, external: n = !1, underline: r = "hover" }) {
	return /* @__PURE__ */ o(j, {
		href: e,
		underline: r,
		target: n ? "_blank" : void 0,
		rel: n ? "noopener noreferrer" : void 0,
		children: t
	});
}
// src/components/List.tsx
function lr({ items: e, divided: t = !0 }) {
	return /* @__PURE__ */ o(N, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(lt, {
			disablePadding: !0,
			children: e.map((n, r) => {
				let i = /* @__PURE__ */ s(a, { children: [
					n.avatarName ? /* @__PURE__ */ o(dt, { children: /* @__PURE__ */ o(tn, {
						name: n.avatarName,
						size: "sm"
					}) }) : null,
					/* @__PURE__ */ o(pt, {
						primary: n.title,
						secondary: n.subtitle
					}),
					n.meta ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: n.meta
					}) : null
				] });
				return /* @__PURE__ */ s(p, { children: [n.onClick ? /* @__PURE__ */ o(ft, {
					onClick: n.onClick,
					children: i
				}) : /* @__PURE__ */ o(ut, { children: i }), t && r < e.length - 1 ? /* @__PURE__ */ o(Q, {}) : null] }, n.id);
			})
		})
	});
}
// src/components/MultiSelect.tsx
function ur({ label: e, name: t, options: n, value: r, defaultValue: i = [], placeholder: a = "Select options", onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i), g = r === void 0 ? m : r, _ = new Map(n.map((e) => [e.value, e.label]));
	return /* @__PURE__ */ s(mt, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(gt, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ o(_t, {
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
				renderValue: (e) => e.length === 0 ? /* @__PURE__ */ o(k, {
					component: "span",
					sx: { color: "text.secondary" },
					children: a
				}) : /* @__PURE__ */ o(k, {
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
			l || u ? /* @__PURE__ */ o(ht, { children: l ?? u }) : null
		]
	});
}
// src/components/Navbar.tsx
function dr({ brand: e, links: t = [], actions: n, sticky: r = !0, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(vt, {
		position: r ? "sticky" : "static",
		color: "default",
		elevation: 0,
		sx: {
			bgcolor: "background.paper",
			borderBottom: 1,
			borderColor: "divider"
		},
		children: /* @__PURE__ */ o(I, {
			maxWidth: !i && "lg",
			children: /* @__PURE__ */ s(yt, {
				disableGutters: !0,
				sx: {
					gap: 3,
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 3
					},
					children: [/* @__PURE__ */ o(k, {
						sx: {
							fontWeight: 700,
							fontSize: "1.125rem"
						},
						children: e
					}), t.length > 0 ? /* @__PURE__ */ o(k, {
						component: "nav",
						sx: {
							display: {
								xs: "none",
								sm: "flex"
							},
							gap: 2.5
						},
						children: t.map((e) => /* @__PURE__ */ o(j, {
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
				}), n ? /* @__PURE__ */ o(k, {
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
function fr({ items: e, onMarkAllRead: t, onClear: n, emptyMessage: r = "You are all caught up." }) {
	let [i, c] = x(null), l = e.filter((e) => e.unread).length;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(A, {
		"aria-label": "Notifications",
		onClick: (e) => c(e.currentTarget),
		size: "small",
		sx: {
			border: 1,
			borderColor: "divider",
			borderRadius: 2
		},
		children: /* @__PURE__ */ o(bt, {
			badgeContent: l,
			color: "error",
			children: /* @__PURE__ */ o(Kt, {})
		})
	}), /* @__PURE__ */ s(xt, {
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
			/* @__PURE__ */ s(k, {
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
				}), /* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						gap: .5
					},
					children: [t && l > 0 ? /* @__PURE__ */ o(D, {
						size: "small",
						variant: "text",
						onClick: t,
						children: "Mark all read"
					}) : null, n && e.length > 0 ? /* @__PURE__ */ o(D, {
						size: "small",
						variant: "text",
						onClick: n,
						children: "Clear"
					}) : null]
				})]
			}),
			/* @__PURE__ */ o(Q, {}),
			e.length === 0 ? /* @__PURE__ */ o(k, {
				sx: {
					p: 3,
					textAlign: "center"
				},
				children: /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					children: r
				})
			}) : /* @__PURE__ */ o(k, {
				sx: {
					maxHeight: 340,
					overflowY: "auto"
				},
				children: e.map((t, n) => /* @__PURE__ */ s(p, { children: [/* @__PURE__ */ s(k, {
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
					children: [/* @__PURE__ */ o(k, { sx: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						mt: .75,
						flexShrink: 0,
						bgcolor: t.unread ? "primary.main" : "transparent"
					} }), /* @__PURE__ */ s(k, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ s(k, {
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
				}), n < e.length - 1 ? /* @__PURE__ */ o(Q, {}) : null] }, t.id))
			})
		]
	})] });
}
// src/components/NumberInput.tsx
function pr({ label: e, name: t, placeholder: n, value: r, defaultValue: i, min: a, max: s, step: c = 1, onChange: l, error: u, helperText: d, required: f = !1, disabled: p = !1, fullWidth: m = !0 }) {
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
function mr({ page: e, totalPages: t, onChange: n, size: r = "md" }) {
	return /* @__PURE__ */ o(St, {
		page: e,
		count: t,
		onChange: (e, t) => n(t),
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		shape: "rounded"
	});
}
// src/components/PasswordInput.tsx
function hr({ label: e = "Password", name: t, placeholder: n, value: r, defaultValue: i, onChange: a, error: s, helperText: c, required: l = !1, disabled: u = !1, fullWidth: d = !0 }) {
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
		slotProps: { input: { endAdornment: /* @__PURE__ */ o(tt, {
			position: "end",
			children: /* @__PURE__ */ o(A, {
				"aria-label": f ? "Hide password" : "Show password",
				onClick: () => p((e) => !e),
				edge: "end",
				size: "small",
				disabled: u,
				children: /* @__PURE__ */ o(Ut, { off: f })
			})
		}) } }
	});
}
// src/components/Popover.tsx
var gr = {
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
function _r({ trigger: e, children: t, placement: n = "bottom-start" }) {
	let [r, i] = x(null), c = gr[n];
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(k, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => i(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(xt, {
		open: !!r,
		anchorEl: r,
		onClose: () => i(null),
		anchorOrigin: c.anchor,
		transformOrigin: c.transform,
		children: /* @__PURE__ */ o(k, {
			sx: {
				p: 2,
				minWidth: 220
			},
			children: t
		})
	})] });
}
// src/components/ProfileMenu.tsx
var vr = {
	online: "#16A34A",
	away: "#D97706",
	busy: "#DC2626",
	offline: "#94A3B8"
};
function yr({ name: e, email: t, role: n, avatarSrc: r, status: i = "online", compact: c = !1, items: l }) {
	let [u, f] = x(null), m = !!u;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s(k, {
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
			/* @__PURE__ */ s(k, {
				sx: {
					position: "relative",
					display: "inline-flex"
				},
				children: [/* @__PURE__ */ o(tn, {
					name: e,
					src: r,
					size: "sm"
				}), /* @__PURE__ */ o(k, { sx: {
					position: "absolute",
					right: -1,
					bottom: -1,
					width: 10,
					height: 10,
					borderRadius: "50%",
					bgcolor: vr[i],
					border: "2px solid",
					borderColor: "background.paper"
				} })]
			}),
			c ? null : /* @__PURE__ */ s(k, {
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
			/* @__PURE__ */ o(Wt, {})
		]
	}), /* @__PURE__ */ s(J, {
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
			/* @__PURE__ */ s(k, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ s(k, {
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
			/* @__PURE__ */ o(Q, {}),
			l.map((e, t) => /* @__PURE__ */ s(p, { children: [e.dividerBefore ? /* @__PURE__ */ o(Q, {}) : null, /* @__PURE__ */ s(Y, {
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
				children: [/* @__PURE__ */ s(k, { children: [/* @__PURE__ */ o(d, {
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
function br({ value: e, label: t, showValue: n = !0, tone: r = "primary" }) {
	let i = Math.max(0, Math.min(100, e));
	return /* @__PURE__ */ s(k, {
		sx: { width: "100%" },
		children: [t || n ? /* @__PURE__ */ s(k, {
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
		}) : null, /* @__PURE__ */ o(Ct, {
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
function xr({ label: e, name: t, options: n, value: r, defaultValue: i, direction: a = "column", onChange: c, error: l, disabled: u = !1 }) {
	return /* @__PURE__ */ s(mt, {
		error: !!l,
		disabled: u,
		children: [
			e ? /* @__PURE__ */ o(wt, { children: e }) : null,
			/* @__PURE__ */ o(Et, {
				name: t,
				value: r,
				defaultValue: i,
				row: a === "row",
				onChange: (e, t) => c?.(t),
				children: n.map((e) => /* @__PURE__ */ o(M, {
					value: e.value,
					disabled: u || e.disabled,
					control: /* @__PURE__ */ o(Tt, { size: "small" }),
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
			l ? /* @__PURE__ */ o(ht, { children: l }) : null
		]
	});
}
// src/components/Rating.tsx
var Sr = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function Cr({ label: e, value: t, defaultValue: n = 0, max: r = 5, readOnly: i = !1, size: a = "md", onChange: c }) {
	let [l, u] = x(n);
	return /* @__PURE__ */ s(k, {
		sx: {
			display: "inline-flex",
			flexDirection: "column",
			gap: .5
		},
		children: [e ? /* @__PURE__ */ o(d, {
			variant: "body2",
			sx: { fontWeight: 500 },
			children: e
		}) : null, /* @__PURE__ */ o(Dt, {
			value: t === void 0 ? l : t,
			max: r,
			readOnly: i,
			size: Sr[a],
			onChange: (e, n) => {
				let r = n ?? 0;
				t === void 0 && u(r), c?.(r);
			}
		})]
	});
}
// src/components/Section.tsx
var wr = {
	sm: 4,
	md: 7,
	lg: 10
}, Tr = {
	default: "background.default",
	subtle: "action.hover",
	paper: "background.paper"
};
function Er({ id: e, children: t, surface: n = "default", spacing: r = "md" }) {
	return /* @__PURE__ */ o(k, {
		id: e,
		component: "section",
		sx: {
			width: "100%",
			py: wr[r],
			bgcolor: Tr[n]
		},
		children: t
	});
}
// src/components/SegmentedControl.tsx
function Dr({ options: e, value: t, defaultValue: n, size: r = "md", onChange: i }) {
	let [a, s] = x(n ?? e[0]?.value ?? "");
	return /* @__PURE__ */ o(kt, {
		exclusive: !0,
		value: t === void 0 ? a : t,
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		onChange: (e, n) => {
			n !== null && (t === void 0 && s(n), i?.(n));
		},
		children: e.map((e) => /* @__PURE__ */ o(Ot, {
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
function Or({ label: e, name: t, options: n, value: r, defaultValue: i = "", placeholder: a, onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i);
	return /* @__PURE__ */ s(mt, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(gt, {
				id: p,
				children: e
			}) : null,
			/* @__PURE__ */ s(_t, {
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
			l || u ? /* @__PURE__ */ o(ht, { children: l ?? u }) : null
		]
	});
}
// src/components/Sidebar.tsx
var kr = {
	sm: 220,
	md: 256,
	lg: 296
}, Ar = {
	primary: "primary",
	neutral: "default",
	success: "success",
	warning: "warning",
	error: "error"
};
function jr(e) {
	return e ? typeof e == "string" ? /* @__PURE__ */ o(On, {
		name: e,
		size: "sm"
	}) : e : null;
}
function Mr({ sections: e, variant: t = "default", activeVariant: n = "soft", width: r = "md", bordered: i = !0, collapsible: c = !1, collapsed: l, defaultCollapsed: u = !1, onCollapsedChange: f, header: m, collapsedHeader: h, footer: g }) {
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
	let w = t === "compact", T = t === "floating", te = t === "tinted", D = y ? 74 : kr[r];
	function O(e) {
		return e ? n === "bar" ? (e) => ({
			bgcolor: K(e.palette.primary.main, .08),
			color: "primary.main",
			boxShadow: `inset 3px 0 0 ${e.palette.primary.main}`,
			borderRadius: "0 8px 8px 0",
			"&:hover": { bgcolor: K(e.palette.primary.main, .13) },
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
			bgcolor: K(e.palette.primary.main, .1),
			color: "primary.main",
			"&:hover": { bgcolor: K(e.palette.primary.main, .16) },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		}) : { "&:hover": { bgcolor: "action.hover" } };
	}
	return /* @__PURE__ */ s(k, {
		component: "aside",
		sx: (e) => ({
			width: {
				xs: "100%",
				md: D
			},
			flexShrink: 0,
			transition: "width 180ms ease",
			bgcolor: te ? K(e.palette.text.primary, .025) : "background.paper",
			borderStyle: "solid",
			borderColor: K(e.palette.divider, .8),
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
			m || h || c ? /* @__PURE__ */ s(k, {
				sx: {
					px: y ? 1.25 : 2,
					py: w ? 1.25 : 1.75,
					display: "flex",
					alignItems: "center",
					justifyContent: y ? "center" : "space-between",
					gap: 1
				},
				children: [y ? h ? /* @__PURE__ */ o(k, { children: h }) : null : m ? /* @__PURE__ */ o(k, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: m
				}) : /* @__PURE__ */ o("span", {}), c ? /* @__PURE__ */ o(jt, {
					title: y ? "Expand sidebar" : "Collapse sidebar",
					placement: "right",
					children: /* @__PURE__ */ o(A, {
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
						children: o(y ? he : me, { fontSize: "small" })
					})
				}) : null]
			}) : null,
			/* @__PURE__ */ o(k, {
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
				children: e.map((e, t) => /* @__PURE__ */ s(k, { children: [e.title && !y ? /* @__PURE__ */ o(d, {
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
				}) : null, /* @__PURE__ */ o(lt, {
					disablePadding: !0,
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: .35
					},
					children: e.items.map((e) => {
						let t = !!e.children?.length, r = !!b[e.label], i = jr(e.icon), c = /* @__PURE__ */ s(ft, {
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
							children: [i ? /* @__PURE__ */ o(At, {
								sx: {
									minWidth: y ? 0 : 32,
									color: e.active ? "inherit" : "text.secondary",
									justifyContent: "center"
								},
								children: i
							}) : null, y ? null : /* @__PURE__ */ s(a, { children: [
								/* @__PURE__ */ o(pt, {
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
									color: e.active && n === "pill" ? "default" : Ar[e.badgeTone ?? "primary"],
									sx: e.active && n === "pill" ? {
										bgcolor: "rgba(255,255,255,0.22)",
										color: "inherit"
									} : {
										height: 20,
										fontSize: "0.7rem"
									}
								}),
								t ? o(r ? ge : z, { fontSize: "small" }) : null
							] })]
						});
						return /* @__PURE__ */ s(p, { children: [y ? /* @__PURE__ */ o(jt, {
							title: e.label,
							placement: "right",
							arrow: !0,
							children: /* @__PURE__ */ o("span", { children: c })
						}) : c, t && !y ? /* @__PURE__ */ o(Ze, {
							in: r,
							timeout: "auto",
							unmountOnExit: !0,
							children: /* @__PURE__ */ o(lt, {
								disablePadding: !0,
								sx: {
									pl: i ? 4 : 2,
									pt: .25,
									display: "flex",
									flexDirection: "column",
									gap: .25
								},
								children: e.children?.map((e) => /* @__PURE__ */ s(ft, {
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
									children: [/* @__PURE__ */ o(pt, {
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
										color: Ar[e.badgeTone ?? "neutral"],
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
			g && !y ? /* @__PURE__ */ o(k, {
				sx: (e) => ({
					p: w ? 1.5 : 2,
					borderStyle: "solid",
					borderWidth: 0,
					borderTopWidth: "1px",
					borderColor: K(e.palette.divider, .7)
				}),
				children: g
			}) : null
		]
	});
}
// src/components/Slider.tsx
function Nr({ label: e, value: t, defaultValue: n = 50, min: r = 0, max: i = 100, step: a = 1, showValue: c = !0, onChange: l, disabled: u = !1 }) {
	let [f, p] = x(n), m = t === void 0 ? f : t;
	return /* @__PURE__ */ s(k, {
		sx: { width: "100%" },
		children: [e || c ? /* @__PURE__ */ s(k, {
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
		}) : null, /* @__PURE__ */ o(Mt, {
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
var Pr = {
	sm: 18,
	md: 28,
	lg: 40
};
function Fr({ size: e = "md", label: t }) {
	return /* @__PURE__ */ s(k, {
		role: "status",
		sx: {
			display: "inline-flex",
			alignItems: "center",
			gap: 1.5
		},
		children: [/* @__PURE__ */ o(O, {
			size: Pr[e],
			color: "primary"
		}), t ? /* @__PURE__ */ o(d, {
			variant: "body2",
			color: "text.secondary",
			children: t
		}) : null]
	});
}
// src/components/StatCard.tsx
var Ir = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
};
function Lr({ label: e, value: t, change: n, changeTone: r = "neutral", helperText: i }) {
	return /* @__PURE__ */ o(re, {
		elevation: 0,
		children: /* @__PURE__ */ s(ae, {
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
				/* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						alignItems: "baseline",
						gap: 1.5
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "h4",
						sx: { fontWeight: 700 },
						children: t
					}), n ? /* @__PURE__ */ o(d, {
						variant: "caption",
						sx: {
							fontWeight: 600,
							color: Ir[r]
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
function Rr({ steps: e, activeStep: t, orientation: n = "horizontal" }) {
	return /* @__PURE__ */ o(Ft, {
		activeStep: t,
		orientation: n,
		children: e.map((e, t) => /* @__PURE__ */ o(Nt, { children: /* @__PURE__ */ o(Pt, {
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
function zr({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(M, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(It, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/Tabs.tsx
function Br({ items: e, value: t, defaultValue: n, onChange: r }) {
	let i = e[0]?.value ?? "", [a, c] = x(n ?? i), l = t === void 0 ? a : t, u = e.find((e) => e.value === l);
	return /* @__PURE__ */ s(k, { children: [/* @__PURE__ */ o(Rt, {
		value: l,
		onChange: (e, n) => {
			t === void 0 && c(n), r?.(n);
		},
		sx: {
			borderBottom: 1,
			borderColor: "divider"
		},
		children: e.map((e) => /* @__PURE__ */ o(Lt, {
			value: e.value,
			label: e.label,
			disabled: e.disabled
		}, e.value))
	}), u?.content === void 0 ? null : /* @__PURE__ */ o(k, {
		sx: { pt: 2 },
		children: u.content
	})] });
}
// src/components/TagInput.tsx
function Vr({ label: e, value: t, defaultValue: n = [], placeholder: r = "Type and press Enter...", maxTags: i, onChange: a, error: c, helperText: l, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(n), [m, h] = x(""), g = t === void 0 ? f : t;
	function _(e) {
		t === void 0 && p(e), a?.(e);
	}
	function v(e) {
		let t = e.trim();
		t && (g.includes(t) ? h("") : i !== void 0 && g.length >= i || (_([...g, t]), h("")));
	}
	return /* @__PURE__ */ s(k, {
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
		}), g.length > 0 ? /* @__PURE__ */ o(k, {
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
function Hr({ label: e, name: t, placeholder: n, rows: r = 4, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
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
function Ur({ label: e, name: t, value: n, defaultValue: r, onChange: i, error: a, helperText: s, required: c = !1, disabled: l = !1, fullWidth: u = !0 }) {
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
var Wr = {
	neutral: "text.disabled",
	primary: "primary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Gr({ items: e }) {
	return /* @__PURE__ */ o(k, {
		sx: {
			display: "flex",
			flexDirection: "column"
		},
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return /* @__PURE__ */ s(k, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [/* @__PURE__ */ s(k, {
					sx: {
						display: "flex",
						flexDirection: "column",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ o(k, { sx: {
						width: 12,
						height: 12,
						borderRadius: "50%",
						mt: .75,
						bgcolor: Wr[t.tone ?? "primary"],
						flexShrink: 0
					} }), r ? null : /* @__PURE__ */ o(k, { sx: {
						width: 2,
						flex: 1,
						minHeight: 28,
						bgcolor: "divider",
						my: .5
					} })]
				}), /* @__PURE__ */ s(k, {
					sx: {
						pb: r ? 0 : 2.5,
						flex: 1
					},
					children: [/* @__PURE__ */ s(k, {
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
var Kr = {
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
function qr({ open: e, message: t, title: n, tone: r = "info", variant: i = "filled", position: a = "bottom-right", durationMs: c = 4e3, onClose: l, actionLabel: u, onAction: d }) {
	return /* @__PURE__ */ o(zt, {
		open: e,
		autoHideDuration: c,
		onClose: (e, t) => {
			t !== "clickaway" && l();
		},
		anchorOrigin: Kr[a],
		children: /* @__PURE__ */ s(S, {
			severity: r,
			variant: i,
			onClose: l,
			sx: {
				minWidth: 280,
				boxShadow: 3
			},
			action: u && d ? /* @__PURE__ */ o(D, {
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
var Jr = m(null), Yr = {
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
function Xr({ children: e, position: t = "bottom-right", maxToasts: n = 4 }) {
	let r = g(Jr), [i, c] = x([]), l = b(/* @__PURE__ */ new Map()), u = h((e) => {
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
	return r ? /* @__PURE__ */ o(a, { children: e }) : /* @__PURE__ */ s(Jr.Provider, {
		value: p,
		children: [e, i.length > 0 ? /* @__PURE__ */ o(k, {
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
				...Yr[t]
			},
			children: i.map((e) => /* @__PURE__ */ s(S, {
				severity: e.tone ?? "info",
				variant: e.variant ?? "filled",
				onClose: () => u(e.id),
				sx: { boxShadow: 4 },
				action: e.actionLabel && e.onAction ? /* @__PURE__ */ o(D, {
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
function Zr() {
	let e = g(Jr);
	if (!e) throw Error("useToast must be used inside ThemeProvider or ToastProvider.");
	return e;
}
// src/components/Tooltip.tsx
function Qr({ content: e, placement: t = "top", children: n }) {
	return /* @__PURE__ */ o(jt, {
		title: e,
		placement: t,
		arrow: !0,
		children: n
	});
}
// src/theme/presets.ts
function $r(e) {
	return e;
}
var ei = {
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
}, ti = {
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
function ni(e = {}) {
	let { mode: t = "light", themeName: n = "ocean", themeConfig: r } = e, a = r ?? ei[n], o = t === "dark", s = ti[a.radius ?? "rounded"], c = o ? a.colors.primaryDarkMode ?? (n === "slate" ? i.colors.neutral[100] : a.colors.primary) : a.colors.primary, l = o && (a.colors.primaryDarkMode || n === "slate") ? i.colors.neutral[950] : a.colors.primaryContrast ?? "#FFFFFF", u = o ? a.colors.secondaryDarkMode ?? a.colors.secondary : a.colors.secondary;
	return $e({
		tokens: i,
		projectTheme: a,
		spacing: i.spacing.unit,
		shape: { borderRadius: s.base },
		palette: {
			mode: t,
			primary: {
				main: c,
				dark: o ? c : a.colors.primaryHover ?? c,
				contrastText: l
			},
			secondary: {
				main: u,
				dark: o ? u : a.colors.secondaryHover ?? u,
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
			fontFamily: a.fontFamily ?? i.typography.fontFamily.sans,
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
var ri = ni({ mode: "light" }), ii = ni({ mode: "dark" });
// src/theme/ThemeProvider.tsx
function ai({ children: e, themeName: t = "ocean", themeConfig: n, mode: r = "light", enableCssBaseline: i = !1 }) {
	let a = y(() => ni({
		mode: r,
		themeName: t,
		themeConfig: n
	}), [
		r,
		t,
		n
	]);
	return /* @__PURE__ */ s(Qe, {
		theme: a,
		children: [i ? /* @__PURE__ */ o(Bt, {}) : null, /* @__PURE__ */ o(Xr, { children: i ? /* @__PURE__ */ o(k, {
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
var oi = "0.1.1";
export { Xt as Accordion, Zt as Alert, Qt as Autocomplete, tn as Avatar, an as AvatarGroup, sn as Badge, dn as Banner, fn as Breadcrumbs, $ as Button, mn as Card, hn as Checkbox, gn as CodeBlock, Sn as ConfirmDialog, wn as Container, Ln as DataTable, Rn as DateInput, Bn as Divider, Hn as Drawer, Un as DropdownMenu, kn as EmptyState, Wn as ErrorBoundary, jn as ErrorState, Gn as FileUpload, Kn as FilterChips, qn as Footer, $n as FormSection, tr as Grid, Xn as Heading, On as Icon, rr as IconButton, ar as Image, or as Input, sr as KeyValueList, cr as Link, lr as List, Mn as LoadingOverlay, _n as Modal, ur as MultiSelect, dr as Navbar, fr as NotificationMenu, pr as NumberInput, mr as Pagination, hr as PasswordInput, _r as Popover, yr as ProfileMenu, br as Progress, xr as RadioGroup, Cr as Rating, Nn as SearchInput, Er as Section, Dr as SegmentedControl, Or as Select, Mr as Sidebar, Pn as Skeleton, Nr as Slider, Fr as Spinner, xn as Stack, Lr as StatCard, Rr as Stepper, Qn as Surface, zr as Switch, Br as Tabs, Vr as TagInput, Yn as Text, Hr as Textarea, ai as ThemeProvider, Ur as TimeInput, Gr as Timeline, qr as Toast, Xr as ToastProvider, Qr as Tooltip, oi as UI_COMPONENTS_VERSION, e as colorTokens, ni as createAppTheme, ii as darkTheme, $r as defineProjectTheme, Tn as iconRegistry, ri as lightTheme, t as spacingTokens, n as textVariantTokens, ei as themePresets, i as tokens, r as typographyTokens, Zr as useToast };

//# sourceMappingURL=index.js.map