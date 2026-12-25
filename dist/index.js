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
import w from "@mui/material/Avatar";
import T from "@mui/material/Button";
import E from "@mui/material/CircularProgress";
import D from "@mui/material/Box";
import { AddIcon as O, BellIcon as k, CalendarIcon as A, CartIcon as j, ChartIcon as M, CheckIcon as ee, ChevronDownIcon as te, ChevronLeftIcon as ne, ChevronRightIcon as re, ChevronUpIcon as N, ClockIcon as P, CloseIcon as F, ColumnsIcon as I, CopyIcon as L, DashboardIcon as R, DeleteIcon as ie, DownloadIcon as ae, EditIcon as z, ErrorIcon as oe, EyeIcon as se, EyeOffIcon as ce, FilterIcon as le, HeartIcon as ue, HomeIcon as de, InfoIcon as fe, InventoryIcon as pe, LayersIcon as me, LineChartIcon as he, LockIcon as ge, LogoutIcon as _e, MenuIcon as ve, MoonIcon as ye, MoreVerticalIcon as be, OfferIcon as xe, OrdersIcon as Se, PaletteIcon as B, PieChartIcon as V, RefreshIcon as Ce, SearchIcon as we, SettingsIcon as H, ShieldIcon as Te, ShoppingBagIcon as U, SparkleIcon as Ee, StarIcon as De, StorefrontIcon as Oe, SuccessIcon as W, SunIcon as ke, TagIcon as Ae, TrendingDownIcon as je, TrendingUpIcon as Me, UploadIcon as Ne, UserIcon as Pe, UsersIcon as Fe, WarningIcon as Ie } from "./icons/index.js";
import G from "@mui/material/IconButton";
import Le from "@mui/material/InputAdornment";
import Re from "@mui/material/TextField";
import K from "@mui/material/Paper";
import q from "@mui/material/Skeleton";
import { ThemeProvider as ze, alpha as J, createTheme as Be, styled as Ve, useTheme as He } from "@mui/material/styles";
import Ue from "@mui/icons-material/ChevronLeftRounded";
import We from "@mui/icons-material/ChevronRightRounded";
import Ge from "@mui/icons-material/CalendarTodayRounded";
import Ke from "@mui/icons-material/LockRounded";
import qe from "@mui/material/Divider";
import Je from "@mui/material/Popover";
import Ye from "@mui/material/Table";
import Xe from "@mui/material/TableBody";
import Y from "@mui/material/TableCell";
import Ze from "@mui/material/TableContainer";
import Qe from "@mui/material/TableHead";
import $e from "@mui/material/TableRow";
import X from "@mui/material/Tooltip";
import et from "@mui/material/Autocomplete";
import tt from "@mui/material/AvatarGroup";
import Z from "@mui/material/Chip";
import nt from "@mui/material/Card";
import rt from "@mui/material/CardContent";
import { BarChart as it } from "@mui/x-charts/BarChart";
import at from "@mui/material/Breadcrumbs";
import ot from "@mui/material/Link";
import st from "@mui/material/CardActions";
import ct from "@mui/material/Checkbox";
import lt from "@mui/material/FormControlLabel";
import ut from "@mui/icons-material/CloseRounded";
import dt from "@mui/icons-material/SearchRounded";
import ft from "@mui/material/Dialog";
import pt from "@mui/material/InputBase";
import mt from "@mui/material/List";
import ht from "@mui/material/ListItemButton";
import gt from "@mui/material/DialogActions";
import _t from "@mui/material/DialogContent";
import vt from "@mui/material/DialogTitle";
import yt from "@mui/material/Stack";
import bt from "@mui/material/Container";
import xt from "@mui/material/Collapse";
import St from "@mui/material/Backdrop";
import Ct from "@mui/material/Menu";
import wt from "@mui/material/MenuItem";
import Tt from "@mui/material/TablePagination";
import Et from "@mui/material/TableSortLabel";
import { AdapterDayjs as Dt } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as Ot } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider as kt } from "@mui/x-date-pickers/LocalizationProvider";
import At from "dayjs";
import jt from "@mui/icons-material/DateRangeRounded";
import { PieChart as Mt } from "@mui/x-charts/PieChart";
import Nt from "@mui/material/Drawer";
import { keyframes as Pt } from "@emotion/react";
import Ft from "@mui/icons-material/CloudUploadRounded";
import It from "@mui/icons-material/CropRounded";
import Lt from "@mui/icons-material/DeleteOutlineRounded";
import Rt from "@mui/icons-material/RestartAltRounded";
import zt from "@mui/icons-material/RotateLeftRounded";
import Bt from "@mui/icons-material/RotateRightRounded";
import Vt from "@mui/icons-material/VisibilityRounded";
import Ht from "@mui/icons-material/ZoomInRounded";
import Ut from "@mui/material/Slider";
import Wt from "@mui/material/Switch";
import { ReactCrop as Gt, centerCrop as Kt, cropToCanvas as qt, makeAspectCrop as Jt } from "react-image-crop";
import { ChartsReferenceLine as Yt } from "@mui/x-charts/ChartsReferenceLine";
import { LineChart as Xt } from "@mui/x-charts/LineChart";
import Zt from "@mui/material/ListItem";
import Qt from "@mui/material/ListItemAvatar";
import $t from "@mui/material/ListItemText";
import en from "@mui/material/FormControl";
import tn from "@mui/material/FormHelperText";
import nn from "@mui/material/InputLabel";
import rn from "@mui/material/Select";
import an from "@mui/material/AppBar";
import on from "@mui/material/Toolbar";
import sn from "@mui/material/Badge";
import cn from "@mui/material/Pagination";
import ln from "@mui/icons-material/ShoppingBagOutlined";
import un from "@mui/material/LinearProgress";
import dn from "@mui/icons-material/AddRounded";
import fn from "@mui/icons-material/RemoveRounded";
import pn from "@mui/material/FormLabel";
import mn from "@mui/material/Radio";
import hn from "@mui/material/RadioGroup";
import { Gauge as gn, gaugeClasses as _n } from "@mui/x-charts/Gauge";
import vn from "@mui/material/Rating";
import yn from "@mui/material/ToggleButton";
import bn from "@mui/material/ToggleButtonGroup";
import xn from "@mui/material/ListItemIcon";
import { SparkLineChart as Sn } from "@mui/x-charts/SparkLineChart";
import Cn from "@mui/icons-material/CheckCircleRounded";
import wn from "@mui/icons-material/ErrorRounded";
import Tn from "@mui/icons-material/WarningAmberRounded";
import En from "@mui/material/ButtonBase";
import Dn from "@mui/material/Step";
import On from "@mui/material/StepButton";
import kn, { stepConnectorClasses as An } from "@mui/material/StepConnector";
import jn from "@mui/material/StepContent";
import Mn from "@mui/material/StepLabel";
import Nn from "@mui/material/Stepper";
import Pn from "@mui/material/Tab";
import Fn from "@mui/material/Tabs";
import In from "@mui/material/Snackbar";
import { RichTreeView as Ln } from "@mui/x-tree-view/RichTreeView";
import Rn from "@mui/material/CssBaseline";
// src/components/icons.tsx
function zn() {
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
function Bn() {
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
function Vn({ off: e = !1 }) {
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
function Hn() {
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
function Un() {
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
function Wn() {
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
function Gn() {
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
function Kn() {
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
function qn() {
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
function Jn({ items: e, allowMultiple: t = !1 }) {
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
			expandIcon: /* @__PURE__ */ o(Hn, {}),
			children: /* @__PURE__ */ o(d, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: e.title
			})
		}), /* @__PURE__ */ o(l, { children: e.content })]
	}, e.id)) });
}
// src/components/Alert.tsx
function Yn({ title: e, message: t, tone: n = "info", onClose: r }) {
	return /* @__PURE__ */ s(S, {
		severity: n,
		onClose: r,
		variant: "outlined",
		children: [e ? /* @__PURE__ */ o(C, { children: e }) : null, t]
	});
}
// src/components/Avatar.tsx
var Xn = {
	sm: 32,
	md: 40,
	lg: 56
};
function Zn(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function Qn({ name: e, src: t, size: n = "md" }) {
	let r = Xn[n];
	return /* @__PURE__ */ o(w, {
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
		children: Zn(e)
	});
}
// src/components/Button.tsx
var $n = {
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
}, er = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function tr({ children: e, variant: t = "primary", size: n = "md", fullWidth: r = !1, loading: i = !1, disabled: a = !1, type: s = "button", onClick: c }) {
	let l = $n[t];
	return /* @__PURE__ */ o(T, {
		type: s,
		variant: l.variant,
		color: l.color,
		size: er[n],
		fullWidth: r,
		disabled: a || i,
		onClick: c,
		startIcon: i ? /* @__PURE__ */ o(E, {
			size: 16,
			color: "inherit"
		}) : void 0,
		children: e
	});
}
// src/components/Icon.tsx
var nr = {
	add: O,
	bell: k,
	calendar: A,
	cart: j,
	chart: M,
	check: ee,
	"chevron-down": te,
	"chevron-left": ne,
	"chevron-right": re,
	"chevron-up": N,
	clock: P,
	close: F,
	columns: I,
	copy: L,
	dashboard: R,
	delete: ie,
	download: ae,
	edit: z,
	error: oe,
	eye: se,
	"eye-off": ce,
	filter: le,
	heart: ue,
	home: de,
	info: fe,
	inventory: pe,
	layers: me,
	"line-chart": he,
	lock: ge,
	logout: _e,
	menu: ve,
	moon: ye,
	"more-vertical": be,
	offer: xe,
	orders: Se,
	palette: B,
	"pie-chart": V,
	refresh: Ce,
	search: we,
	settings: H,
	shield: Te,
	"shopping-bag": U,
	sparkle: Ee,
	star: De,
	storefront: Oe,
	success: W,
	sun: ke,
	tag: Ae,
	"trending-down": je,
	"trending-up": Me,
	upload: Ne,
	user: Pe,
	users: Fe,
	warning: Ie
}, rr = {
	xs: 14,
	sm: 18,
	md: 20,
	lg: 26
}, ir = {
	inherit: "inherit",
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function ar({ name: e, icon: t, size: n = "md", tone: r = "inherit", label: i }) {
	let a = t ?? (e ? nr[e] : null);
	return a ? /* @__PURE__ */ o(D, {
		component: "span",
		"aria-hidden": !i || void 0,
		"aria-label": i,
		sx: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			color: ir[r],
			lineHeight: 0,
			flexShrink: 0
		},
		children: /* @__PURE__ */ o(a, { sx: { fontSize: rr[n] } })
	}) : null;
}
// src/components/EmptyState.tsx
function or({ title: e, description: t, actionLabel: n, onAction: r, secondaryActionLabel: i, onSecondaryAction: a, icon: c = "inventory", compact: l = !1 }) {
	let u = typeof c == "string" ? /* @__PURE__ */ o(ar, {
		name: c,
		size: "lg",
		tone: "primary"
	}) : c;
	return /* @__PURE__ */ s(D, {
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
			u ? /* @__PURE__ */ o(D, {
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
			n && r || i && a ? /* @__PURE__ */ s(D, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [i && a ? /* @__PURE__ */ o(tr, {
					variant: "outlined",
					size: "sm",
					onClick: a,
					children: i
				}) : null, n && r ? /* @__PURE__ */ o(tr, {
					variant: "primary",
					size: "sm",
					onClick: r,
					children: n
				}) : null]
			}) : null
		]
	});
}
// src/components/SearchInput.tsx
function sr({ placeholder: e = "Search...", value: t, defaultValue: n = "", onChange: r, onSearch: i, disabled: a = !1, fullWidth: s = !0, clearAriaLabel: c = "Clear search" }) {
	let [l, u] = x(n), d = t === void 0 ? l : t;
	function f(e) {
		t === void 0 && u(e), r?.(e);
	}
	return /* @__PURE__ */ o(Re, {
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
			startAdornment: /* @__PURE__ */ o(Le, {
				position: "start",
				children: /* @__PURE__ */ o(zn, {})
			}),
			endAdornment: d ? /* @__PURE__ */ o(Le, {
				position: "end",
				children: /* @__PURE__ */ o(G, {
					"aria-label": c,
					onClick: () => {
						f(""), i?.("");
					},
					edge: "end",
					size: "small",
					disabled: a,
					children: /* @__PURE__ */ o(Bn, {})
				})
			}) : void 0
		} }
	});
}
// src/components/Skeleton.tsx
function cr({ variant: e = "rect", width: t = "100%", height: n = 20, lines: r = 3, rows: i = 5, columns: a = 4, count: c = 3, animated: l = !0 }) {
	let u = l ? "wave" : !1;
	return e === "paragraph" ? /* @__PURE__ */ o(D, {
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
	}) : e === "profile" ? /* @__PURE__ */ s(D, {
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
		}), /* @__PURE__ */ s(D, {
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
	}) : e === "stats" ? /* @__PURE__ */ o(D, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(K, {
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
	}) : e === "card" ? /* @__PURE__ */ o(D, {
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
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(K, {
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
	}) : e === "list" ? /* @__PURE__ */ o(K, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: Array.from({ length: c }).map((e, t) => /* @__PURE__ */ s(D, {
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
				/* @__PURE__ */ s(D, {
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
	}) : e === "table" ? /* @__PURE__ */ s(K, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden",
			width: t
		},
		children: [/* @__PURE__ */ o(D, {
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
		}), Array.from({ length: i }).map((e, t) => /* @__PURE__ */ o(D, {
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
// src/components/dateUtils.ts
function Q(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function lr(e) {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
	if (t) return new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
	let n = new Date(e);
	if (Number.isNaN(n.getTime())) {
		let e = /* @__PURE__ */ new Date();
		return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	}
	return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function ur(e) {
	if (!e) return !1;
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
	if (!t) return !1;
	let n = Number(t[1]), r = Number(t[2]), i = Number(t[3]), a = new Date(n, r - 1, i);
	return a.getFullYear() === n && a.getMonth() === r - 1 && a.getDate() === i;
}
function dr(e, t) {
	return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
}
function fr(e, t, n) {
	let r = new Date(e, t + n, 1);
	return {
		year: r.getFullYear(),
		month: r.getMonth()
	};
}
function pr(e, t = 1) {
	let n = lr(e);
	return dr(n, -((n.getDay() - t + 7) % 7));
}
function mr(e) {
	return Array.from({ length: 7 }, (t, n) => dr(e, n));
}
function hr(e, t, n = 1) {
	let r = pr(new Date(e, t, 1), n);
	return Array.from({ length: 42 }, (e, t) => dr(r, t));
}
function gr(e, t) {
	let n = dr(e, 6);
	return `${new Intl.DateTimeFormat(t, {
		month: "short",
		day: "numeric"
	}).format(e)} – ${new Intl.DateTimeFormat(t, {
		month: "short",
		day: "numeric",
		year: "numeric"
	}).format(n)}`;
}
function _r(e, t) {
	return ur(e) ? new Intl.DateTimeFormat(t, {
		month: "short",
		day: "numeric",
		year: "numeric"
	}).format(lr(e)) : "";
}
// src/components/attendanceUtils.ts
var vr = [
	"present",
	"half-day",
	"late",
	"remote",
	"leave",
	"absent",
	"holiday",
	"unmarked"
], yr = {
	present: {
		status: "present",
		shortLabel: "P",
		defaultLabel: "Present",
		countAsPresentWeight: 1
	},
	"half-day": {
		status: "half-day",
		shortLabel: "½",
		defaultLabel: "Half Day",
		countAsPresentWeight: .5
	},
	late: {
		status: "late",
		shortLabel: "L",
		defaultLabel: "Late",
		countAsPresentWeight: 1
	},
	remote: {
		status: "remote",
		shortLabel: "WFH",
		defaultLabel: "Remote",
		countAsPresentWeight: 1
	},
	leave: {
		status: "leave",
		shortLabel: "LV",
		defaultLabel: "On Leave",
		countAsPresentWeight: 0
	},
	absent: {
		status: "absent",
		shortLabel: "A",
		defaultLabel: "Absent",
		countAsPresentWeight: 0
	},
	holiday: {
		status: "holiday",
		shortLabel: "H",
		defaultLabel: "Holiday",
		countAsPresentWeight: 0
	},
	unmarked: {
		status: "unmarked",
		shortLabel: "—",
		defaultLabel: "Unmarked",
		countAsPresentWeight: 0
	}
};
function br(e, t) {
	let n = t.palette.mode === "dark";
	switch (e) {
		case "present": return {
			bgcolor: n ? J(t.palette.success.main, .2) : i.colors.semantic.successBg,
			color: n ? t.palette.success.light : i.colors.semantic.successText,
			borderColor: J(t.palette.success.main, .35)
		};
		case "absent": return {
			bgcolor: n ? J(t.palette.error.main, .2) : i.colors.semantic.errorBg,
			color: n ? t.palette.error.light : i.colors.semantic.errorText,
			borderColor: J(t.palette.error.main, .35)
		};
		case "half-day":
		case "late": return {
			bgcolor: n ? J(t.palette.warning.main, .2) : i.colors.semantic.warningBg,
			color: n ? t.palette.warning.light : i.colors.semantic.warningText,
			borderColor: J(t.palette.warning.main, .38)
		};
		case "leave": return {
			bgcolor: n ? J(t.palette.info.main, .2) : i.colors.semantic.infoBg,
			color: n ? t.palette.info.light : i.colors.semantic.infoText,
			borderColor: J(t.palette.info.main, .35)
		};
		case "remote": return {
			bgcolor: J(t.palette.secondary.main, n ? .22 : .12),
			color: n ? t.palette.secondary.light : t.palette.secondary.dark,
			borderColor: J(t.palette.secondary.main, .35)
		};
		case "holiday": return {
			bgcolor: n ? J(i.colors.neutral[400], .14) : i.colors.neutral[100],
			color: n ? i.colors.neutral[300] : i.colors.neutral[700],
			borderColor: t.palette.divider
		};
		default: return {
			bgcolor: "transparent",
			color: t.palette.text.disabled,
			borderColor: t.palette.divider
		};
	}
}
function xr(e) {
	return e ? typeof e == "string" ? { status: e } : e : { status: "unmarked" };
}
// src/components/AttendanceTracker.tsx
var Sr = {
	employeeColumn: "Employee",
	summaryColumn: "Weekly",
	dailyTotalLabel: "Daily Present",
	today: "Today",
	previousWeek: "Previous week",
	nextWeek: "Next week",
	pickDate: "Jump to date",
	searchPlaceholder: "Filter employees...",
	emptyTitle: "No employees found",
	noSearchResults: "No employees match your search.",
	hoursLabel: "Hours",
	checkInLabel: "In",
	checkOutLabel: "Out",
	noteLabel: "Note",
	saveDetails: "Apply",
	markAllPrefix: "Mark all",
	presentUnit: "d",
	lockedHint: "Locked",
	futureDateHint: "Future date cannot be edited"
};
function Cr({ employees: e, title: t = "Weekly Attendance", subtitle: n, actions: r, weekStart: c, defaultWeekStart: l, onWeekChange: u, weekStartsOn: f = 1, weekendDays: p = [0, 6], weekendStatus: m = "unmarked", holidays: h = [], locale: g, editable: _ = !0, editMode: v = "popover", disableFuture: b = !1, minDate: S, maxDate: C, disabledDates: w = [], isEntryDisabled: E, allowBulkDayMark: O = !0, showDetailsEditor: k = !0, allowedStatuses: A = vr, statusLabels: j, searchable: M = !0, showLegend: ee = !0, showSummary: te = !0, showDailySummary: ne = !0, framed: re = !0, loading: N = !1, labels: P, onEntryChange: F, onBulkDayChange: I }) {
	let L = He(), R = {
		...Sr,
		...P
	}, [ie, ae] = x(() => pr(l ? lr(l) : /* @__PURE__ */ new Date(), f)), z = y(() => c === void 0 ? ie : pr(lr(c), f), [
		c,
		ie,
		f
	]), [oe, se] = x({}), [ce, le] = x(""), [ue, de] = x(null), [fe, pe] = x(() => ({
		year: z.getFullYear(),
		month: z.getMonth()
	})), [me, he] = x(null), [ge, _e] = x(""), [ve, ye] = x(""), [be, xe] = x(""), [Se, B] = x(""), [V, Ce] = x(null), we = Q(/* @__PURE__ */ new Date()), H = y(() => mr(z), [z]), Te = Q(H[6]), U = Q(H[0]), Ee = y(() => new Set(p), [p]), De = y(() => {
		let e = /* @__PURE__ */ new Map();
		return h.forEach((t) => {
			typeof t == "string" ? e.set(Q(lr(t)), { date: t }) : e.set(Q(lr(t.date)), t);
		}), e;
	}, [h]), Oe = y(() => S === void 0 ? void 0 : Q(lr(S)), [S]), W = y(() => C === void 0 ? void 0 : Q(lr(C)), [C]), ke = y(() => new Set(w.map((e) => Q(lr(e)))), [w]), Ae = (e) => {
		if (b && e > we) return R.futureDateHint;
		if (Oe && e < Oe || W && e > W || ke.has(e)) return R.lockedHint;
	}, je = (e, t, n) => {
		if (!_) return { disabled: !0 };
		if (e.locked || n.locked) return {
			disabled: !0,
			reason: R.lockedHint
		};
		let r = Ae(t);
		if (r) return {
			disabled: !0,
			reason: r
		};
		if (E) {
			let r = E({
				employee: e,
				date: t,
				record: n,
				isFuture: t > we
			});
			if (typeof r == "string" && r.trim().length > 0) return {
				disabled: !0,
				reason: r
			};
			if (r === !0) return {
				disabled: !0,
				reason: R.lockedHint
			};
		}
		return { disabled: !1 };
	}, Me = (e) => j?.[e] ?? yr[e].defaultLabel, Ne = (e) => {
		let t = pr(e, f);
		c === void 0 && ae(t), u?.(t);
	}, Pe = (e, t) => {
		let n = `${e.id}:${t}`;
		if (!F && oe[n]) return oe[n];
		let r = e.entries?.[t];
		if (r !== void 0) return xr(r);
		let i = De.get(t);
		if (i) return {
			status: i.status ?? "holiday",
			note: i.label
		};
		let a = lr(t).getDay();
		return Ee.has(a) && m !== "unmarked" ? { status: m } : { status: "unmarked" };
	}, Fe = (e, t, n) => {
		let r = Pe(e, t);
		F ? F({
			employeeId: e.id,
			employee: e,
			date: t,
			record: n,
			previousRecord: r
		}) : se((r) => ({
			...r,
			[`${e.id}:${t}`]: n
		}));
	}, Ie = (e, t) => {
		let n = Le.filter((t) => {
			let n = Pe(t, e);
			return !je(t, e, n).disabled;
		});
		if (n.length === 0) {
			Ce(null);
			return;
		}
		let r = n.map((e) => e.id);
		I ? I({
			date: e,
			status: t,
			employeeIds: r
		}) : n.forEach((n) => {
			let r = Pe(n, e);
			Fe(n, e, {
				...r,
				status: t
			});
		}), Ce(null);
	}, Le = y(() => {
		let t = ce.trim().toLowerCase();
		return t ? e.filter((e) => e.name.toLowerCase().includes(t) || e.role?.toLowerCase().includes(t) || e.department?.toLowerCase().includes(t)) : e;
	}, [e, ce]), q = (e, t, n, r) => {
		if (!je(t, n, r).disabled) {
			if (v === "cycle") {
				let e = A[(A.indexOf(r.status) + 1) % Math.max(1, A.length)];
				Fe(t, n, {
					...r,
					status: e
				});
			} else he({
				anchorEl: e.currentTarget,
				employee: t,
				dateKey: n,
				record: r
			}), _e(r.hours === void 0 ? "" : String(r.hours)), ye(r.checkIn ?? ""), xe(r.checkOut ?? ""), B(r.note ?? "");
		}
	}, ze = (e) => {
		let t = ge.trim() ? Number(ge) : void 0;
		return {
			status: e,
			hours: t !== void 0 && Number.isFinite(t) ? t : void 0,
			checkIn: ve.trim() || void 0,
			checkOut: be.trim() || void 0,
			note: Se.trim() || void 0
		};
	}, Be = (e) => {
		pe({
			year: z.getFullYear(),
			month: z.getMonth()
		}), de(e.currentTarget);
	}, Ve = y(() => hr(fe.year, fe.month, f), [
		fe.year,
		fe.month,
		f
	]), et = y(() => new Intl.DateTimeFormat(g, {
		month: "long",
		year: "numeric"
	}).format(new Date(fe.year, fe.month, 1)), [
		fe.year,
		fe.month,
		g
	]), tt = y(() => H.map((e) => new Intl.DateTimeFormat(g, { weekday: "short" }).format(e)), [H, g]), Z = y(() => H.map((e) => {
		let t = Q(e);
		return Le.reduce((e, n) => e + yr[Pe(n, t).status].countAsPresentWeight, 0);
	}), [
		H,
		Le,
		oe,
		e
	]), nt = /* @__PURE__ */ s(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 2
		},
		children: [
			/* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: {
						xs: "flex-start",
						md: "center"
					},
					justifyContent: "space-between",
					flexDirection: {
						xs: "column",
						md: "row"
					},
					gap: 2
				},
				children: [/* @__PURE__ */ s(D, {
					sx: { minWidth: 0 },
					children: [t ? /* @__PURE__ */ o(d, {
						variant: "h6",
						component: "h3",
						sx: { fontWeight: 600 },
						children: t
					}) : null, n ? /* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: .25 },
						children: n
					}) : null]
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						/* @__PURE__ */ s(D, {
							sx: {
								display: "inline-flex",
								alignItems: "center",
								border: 1,
								borderColor: "divider",
								borderRadius: 1.5,
								px: .5,
								py: .25,
								bgcolor: "background.paper"
							},
							children: [
								/* @__PURE__ */ o(X, {
									title: R.previousWeek,
									children: /* @__PURE__ */ o(G, {
										size: "small",
										"aria-label": R.previousWeek,
										onClick: () => Ne(dr(z, -7)),
										children: /* @__PURE__ */ o(Ue, { fontSize: "small" })
									})
								}),
								/* @__PURE__ */ o(X, {
									title: R.pickDate,
									children: /* @__PURE__ */ o(T, {
										size: "small",
										variant: "text",
										onClick: Be,
										startIcon: /* @__PURE__ */ o(Ge, { sx: { fontSize: 15 } }),
										sx: {
											px: 1.25,
											fontWeight: 600,
											color: "text.primary",
											whiteSpace: "nowrap"
										},
										children: gr(z, g)
									})
								}),
								/* @__PURE__ */ o(X, {
									title: R.nextWeek,
									children: /* @__PURE__ */ o(G, {
										size: "small",
										"aria-label": R.nextWeek,
										onClick: () => Ne(dr(z, 7)),
										children: /* @__PURE__ */ o(We, { fontSize: "small" })
									})
								})
							]
						}),
						/* @__PURE__ */ o(T, {
							size: "small",
							variant: "outlined",
							onClick: () => Ne(/* @__PURE__ */ new Date()),
							sx: { borderRadius: 1.5 },
							children: R.today
						}),
						r
					]
				})]
			}),
			(M || ee) && !N ? /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: {
						xs: "stretch",
						lg: "center"
					},
					justifyContent: "space-between",
					flexDirection: {
						xs: "column",
						lg: "row"
					},
					gap: 1.5
				},
				children: [M ? /* @__PURE__ */ o(D, {
					sx: { width: {
						xs: "100%",
						sm: 260
					} },
					children: /* @__PURE__ */ o(sr, {
						value: ce,
						onChange: le,
						placeholder: R.searchPlaceholder
					})
				}) : /* @__PURE__ */ o("span", {}), ee ? /* @__PURE__ */ o(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: A.filter((e) => e !== "unmarked").map((e) => {
						let t = yr[e], n = br(e, L);
						return /* @__PURE__ */ s(D, {
							sx: {
								display: "inline-flex",
								alignItems: "center",
								gap: .6,
								px: 1,
								py: .35,
								borderRadius: 999,
								border: 1,
								borderColor: n.borderColor,
								bgcolor: n.bgcolor,
								color: n.color
							},
							children: [/* @__PURE__ */ o(d, {
								variant: "caption",
								sx: {
									fontWeight: 700,
									lineHeight: 1
								},
								children: t.shortLabel
							}), /* @__PURE__ */ o(d, {
								variant: "caption",
								sx: {
									fontWeight: 500,
									lineHeight: 1
								},
								children: Me(e)
							})]
						}, e);
					})
				}) : null]
			}) : null,
			N ? /* @__PURE__ */ o(cr, {
				variant: "table",
				rows: 5,
				columns: 8
			}) : Le.length === 0 ? /* @__PURE__ */ o(or, {
				title: e.length === 0 ? R.emptyTitle : R.noSearchResults,
				icon: "users",
				compact: !0
			}) : /* @__PURE__ */ o(Ze, {
				component: K,
				variant: "outlined",
				sx: {
					borderRadius: 2,
					overflowX: "auto"
				},
				children: /* @__PURE__ */ s(Ye, {
					size: "small",
					"aria-label": t,
					children: [/* @__PURE__ */ o(Qe, { children: /* @__PURE__ */ s($e, { children: [
						/* @__PURE__ */ o(Y, {
							sx: {
								minWidth: 200,
								fontWeight: 600,
								position: "sticky",
								left: 0,
								zIndex: 2,
								bgcolor: "background.paper",
								borderRight: 1,
								borderColor: "divider"
							},
							children: R.employeeColumn
						}),
						H.map((e) => {
							let t = Q(e), n = t === we, r = De.get(t), i = Ee.has(e.getDay()) || !!r, a = Ae(t), c = Le.some((e) => {
								let n = Pe(e, t);
								return !je(e, t, n).disabled;
							}), l = _ && O && !a && c, u = new Intl.DateTimeFormat(g, { weekday: "short" }).format(e), f = e.getDate();
							return /* @__PURE__ */ s(Y, {
								align: "center",
								title: a ?? r?.label,
								onClick: l ? (e) => Ce({
									anchorEl: e.currentTarget,
									dateKey: t,
									dayLabel: `${u} ${f}`
								}) : void 0,
								sx: {
									minWidth: 84,
									py: 1.25,
									cursor: l ? "pointer" : "default",
									bgcolor: n ? J(L.palette.primary.main, .08) : i ? J(L.palette.action.hover, .6) : "background.paper",
									borderBottom: n ? `2px solid ${L.palette.primary.main}` : void 0,
									"&:hover": l ? { bgcolor: J(L.palette.primary.main, .12) } : void 0
								},
								children: [
									/* @__PURE__ */ o(d, {
										variant: "caption",
										sx: {
											display: "block",
											fontWeight: 600,
											color: n ? "primary.main" : "text.secondary",
											textTransform: "uppercase",
											letterSpacing: "0.04em"
										},
										children: u
									}),
									/* @__PURE__ */ o(d, {
										variant: "subtitle2",
										sx: {
											fontWeight: 700,
											fontVariantNumeric: "tabular-nums",
											color: n ? "primary.main" : "text.primary"
										},
										children: f
									}),
									r?.label ? /* @__PURE__ */ o(d, {
										variant: "caption",
										color: "text.secondary",
										sx: {
											display: "block",
											fontSize: "0.65rem",
											lineHeight: 1.1,
											maxWidth: 78,
											mx: "auto",
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap"
										},
										children: r.label
									}) : null
								]
							}, t);
						}),
						te ? /* @__PURE__ */ o(Y, {
							align: "right",
							sx: {
								minWidth: 100,
								fontWeight: 600,
								borderLeft: 1,
								borderColor: "divider"
							},
							children: R.summaryColumn
						}) : null
					] }) }), /* @__PURE__ */ s(Xe, { children: [Le.map((e) => {
						let t = 0, n = 0, r = !1;
						return H.forEach((i) => {
							let a = Pe(e, Q(i));
							t += yr[a.status].countAsPresentWeight, a.hours !== void 0 && (n += a.hours, r = !0);
						}), /* @__PURE__ */ s($e, {
							hover: !0,
							children: [
								/* @__PURE__ */ o(Y, {
									sx: {
										position: "sticky",
										left: 0,
										zIndex: 1,
										bgcolor: "background.paper",
										borderRight: 1,
										borderColor: "divider",
										py: 1.25
									},
									children: /* @__PURE__ */ s(D, {
										sx: {
											display: "flex",
											alignItems: "center",
											gap: 1.25
										},
										children: [/* @__PURE__ */ o(Qn, {
											name: e.name,
											src: e.avatarSrc,
											size: "sm"
										}), /* @__PURE__ */ s(D, {
											sx: { minWidth: 0 },
											children: [/* @__PURE__ */ o(d, {
												variant: "body2",
												sx: {
													fontWeight: 600,
													whiteSpace: "nowrap",
													overflow: "hidden",
													textOverflow: "ellipsis"
												},
												children: e.name
											}), e.role || e.department ? /* @__PURE__ */ o(d, {
												variant: "caption",
												color: "text.secondary",
												sx: {
													display: "block",
													whiteSpace: "nowrap",
													overflow: "hidden",
													textOverflow: "ellipsis"
												},
												children: [e.role, e.department].filter(Boolean).join(" · ")
											}) : null]
										})]
									})
								}),
								H.map((t) => {
									let n = Q(t), r = Pe(e, n), i = yr[r.status], a = br(r.status, L), c = n === we, l = Ee.has(t.getDay()) || De.has(n), u = je(e, n, r), f = _ && u.disabled, p = [
										Me(r.status),
										r.hours === void 0 ? null : `${r.hours}h`,
										r.checkIn || r.checkOut ? `${r.checkIn ?? "—"} – ${r.checkOut ?? "—"}` : null,
										r.note ?? null,
										f ? u.reason : null
									].filter(Boolean), m = /* @__PURE__ */ s(D, {
										component: _ ? "button" : "div",
										type: _ ? "button" : void 0,
										disabled: _ ? u.disabled : void 0,
										"aria-label": `${e.name}, ${n}: ${Me(r.status)}${f && u.reason ? ` (${u.reason})` : ""}`,
										onClick: (t) => q(t, e, n, r),
										sx: {
											position: "relative",
											width: "100%",
											minHeight: 38,
											px: 1,
											py: .5,
											borderRadius: 1.5,
											border: 1,
											borderStyle: r.status === "unmarked" ? "dashed" : "solid",
											borderColor: a.borderColor,
											bgcolor: a.bgcolor,
											color: a.color,
											opacity: f ? .68 : 1,
											display: "flex",
											flexDirection: "column",
											alignItems: "center",
											justifyContent: "center",
											fontFamily: "inherit",
											cursor: _ ? u.disabled ? "not-allowed" : "pointer" : "default",
											transition: "transform 120ms ease, box-shadow 120ms ease",
											"&:hover": _ && !u.disabled ? {
												transform: "translateY(-1px)",
												boxShadow: L.shadows[1]
											} : void 0
										},
										children: [
											f ? /* @__PURE__ */ o(Ke, {
												"aria-hidden": "true",
												sx: {
													position: "absolute",
													top: 3,
													right: 3,
													fontSize: 10,
													opacity: .7
												}
											}) : null,
											/* @__PURE__ */ o(d, {
												variant: "caption",
												sx: {
													fontWeight: 700,
													lineHeight: 1.1,
													fontVariantNumeric: "tabular-nums"
												},
												children: i.shortLabel
											}),
											r.hours === void 0 ? null : /* @__PURE__ */ s(d, {
												variant: "caption",
												sx: {
													fontSize: "0.65rem",
													lineHeight: 1.1,
													opacity: .85,
													fontVariantNumeric: "tabular-nums"
												},
												children: [r.hours, "h"]
											})
										]
									});
									return /* @__PURE__ */ o(Y, {
										align: "center",
										sx: {
											p: .75,
											bgcolor: c ? J(L.palette.primary.main, .04) : l ? J(L.palette.action.hover, .35) : void 0
										},
										children: p.length > 0 ? /* @__PURE__ */ o(X, {
											title: p.join(" · "),
											arrow: !0,
											children: m
										}) : m
									}, n);
								}),
								te ? /* @__PURE__ */ s(Y, {
									align: "right",
									sx: {
										borderLeft: 1,
										borderColor: "divider",
										py: 1
									},
									children: [/* @__PURE__ */ s(d, {
										variant: "body2",
										sx: {
											fontWeight: 700,
											fontVariantNumeric: "tabular-nums"
										},
										children: [t, R.presentUnit]
									}), r ? /* @__PURE__ */ s(d, {
										variant: "caption",
										color: "text.secondary",
										sx: {
											display: "block",
											fontVariantNumeric: "tabular-nums"
										},
										children: [n, "h"]
									}) : null]
								}) : null
							]
						}, e.id);
					}), ne ? /* @__PURE__ */ s($e, {
						sx: { bgcolor: J(L.palette.action.hover, .45) },
						children: [
							/* @__PURE__ */ o(Y, {
								sx: {
									position: "sticky",
									left: 0,
									zIndex: 1,
									bgcolor: "background.paper",
									borderRight: 1,
									borderColor: "divider",
									fontWeight: 600
								},
								children: /* @__PURE__ */ o(d, {
									variant: "caption",
									color: "text.secondary",
									sx: { fontWeight: 600 },
									children: R.dailyTotalLabel
								})
							}),
							Z.map((e, t) => /* @__PURE__ */ o(Y, {
								align: "center",
								children: /* @__PURE__ */ s(d, {
									variant: "caption",
									sx: {
										fontWeight: 700,
										fontVariantNumeric: "tabular-nums"
									},
									children: [
										e,
										"/",
										Le.length
									]
								})
							}, t)),
							te ? /* @__PURE__ */ o(Y, {
								align: "right",
								sx: {
									borderLeft: 1,
									borderColor: "divider"
								},
								children: /* @__PURE__ */ s(d, {
									variant: "caption",
									color: "text.secondary",
									sx: {
										fontWeight: 700,
										fontVariantNumeric: "tabular-nums"
									},
									children: [Z.reduce((e, t) => e + t, 0), R.presentUnit]
								})
							}) : null
						]
					}) : null] })]
				})
			}),
			/* @__PURE__ */ s(Je, {
				open: !!ue,
				anchorEl: ue,
				onClose: () => de(null),
				anchorOrigin: {
					vertical: "bottom",
					horizontal: "center"
				},
				transformOrigin: {
					vertical: "top",
					horizontal: "center"
				},
				slotProps: { paper: { sx: {
					p: 2,
					width: 296,
					borderRadius: 2
				} } },
				children: [
					/* @__PURE__ */ s(D, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							mb: 1.5
						},
						children: [
							/* @__PURE__ */ o(G, {
								size: "small",
								onClick: () => pe((e) => e.month === 0 ? {
									year: e.year - 1,
									month: 11
								} : {
									year: e.year,
									month: e.month - 1
								}),
								children: /* @__PURE__ */ o(Ue, { fontSize: "small" })
							}),
							/* @__PURE__ */ o(d, {
								variant: "subtitle2",
								sx: { fontWeight: 600 },
								children: et
							}),
							/* @__PURE__ */ o(G, {
								size: "small",
								onClick: () => pe((e) => e.month === 11 ? {
									year: e.year + 1,
									month: 0
								} : {
									year: e.year,
									month: e.month + 1
								}),
								children: /* @__PURE__ */ o(We, { fontSize: "small" })
							})
						]
					}),
					/* @__PURE__ */ o(D, {
						sx: {
							display: "grid",
							gridTemplateColumns: "repeat(7, 1fr)",
							gap: .5,
							mb: .5
						},
						children: tt.map((e, t) => /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							align: "center",
							sx: { fontWeight: 600 },
							children: e.slice(0, 2)
						}, t))
					}),
					/* @__PURE__ */ o(D, {
						sx: {
							display: "grid",
							gridTemplateColumns: "repeat(7, 1fr)",
							gap: .5
						},
						children: Ve.map((e) => {
							let t = Q(e), n = e.getMonth() === fe.month, r = t >= U && t <= Te, i = t === we;
							return /* @__PURE__ */ o(D, {
								component: "button",
								type: "button",
								onClick: () => {
									Ne(e), de(null);
								},
								sx: {
									height: 34,
									border: +!!i,
									borderColor: "primary.main",
									borderRadius: 1,
									bgcolor: r ? J(L.palette.primary.main, .14) : "transparent",
									color: n ? r ? "primary.main" : "text.primary" : "text.disabled",
									fontWeight: r || i ? 700 : 400,
									fontSize: "0.78rem",
									fontVariantNumeric: "tabular-nums",
									cursor: "pointer",
									fontFamily: "inherit",
									"&:hover": { bgcolor: J(L.palette.primary.main, .22) }
								},
								children: e.getDate()
							}, t);
						})
					})
				]
			}),
			/* @__PURE__ */ o(Je, {
				open: !!me,
				anchorEl: me?.anchorEl ?? null,
				onClose: () => he(null),
				anchorOrigin: {
					vertical: "bottom",
					horizontal: "center"
				},
				transformOrigin: {
					vertical: "top",
					horizontal: "center"
				},
				slotProps: { paper: { sx: {
					p: 2,
					width: 288,
					borderRadius: 2
				} } },
				children: me ? /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1.5
					},
					children: [
						/* @__PURE__ */ s(D, { children: [/* @__PURE__ */ o(d, {
							variant: "subtitle2",
							sx: { fontWeight: 600 },
							children: me.employee.name
						}), /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: me.dateKey
						})] }),
						/* @__PURE__ */ o(D, {
							sx: {
								display: "grid",
								gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
								gap: .75
							},
							children: A.map((e) => {
								let t = yr[e], n = br(e, L), r = me.record.status === e;
								return /* @__PURE__ */ s(D, {
									component: "button",
									type: "button",
									onClick: () => {
										let t = ze(e);
										Fe(me.employee, me.dateKey, t), he(null);
									},
									sx: {
										display: "flex",
										alignItems: "center",
										gap: .75,
										px: 1,
										py: .75,
										borderRadius: 1.25,
										border: r ? 2 : 1,
										borderColor: r ? L.palette.primary.main : n.borderColor,
										bgcolor: n.bgcolor,
										color: n.color,
										cursor: "pointer",
										fontFamily: "inherit",
										textAlign: "left"
									},
									children: [/* @__PURE__ */ o(d, {
										variant: "caption",
										sx: { fontWeight: 700 },
										children: t.shortLabel
									}), /* @__PURE__ */ o(d, {
										variant: "caption",
										sx: { fontWeight: 500 },
										children: Me(e)
									})]
								}, e);
							})
						}),
						k ? /* @__PURE__ */ s(a, { children: [
							/* @__PURE__ */ o(qe, {}),
							/* @__PURE__ */ s(D, {
								sx: {
									display: "grid",
									gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
									gap: 1
								},
								children: [
									/* @__PURE__ */ o(Re, {
										size: "small",
										type: "number",
										label: R.hoursLabel,
										value: ge,
										onChange: (e) => _e(e.target.value),
										slotProps: { htmlInput: {
											min: 0,
											max: 24,
											step: .5
										} }
									}),
									/* @__PURE__ */ o(Re, {
										size: "small",
										label: R.checkInLabel,
										placeholder: "09:00",
										value: ve,
										onChange: (e) => ye(e.target.value)
									}),
									/* @__PURE__ */ o(Re, {
										size: "small",
										label: R.checkOutLabel,
										placeholder: "17:30",
										value: be,
										onChange: (e) => xe(e.target.value)
									})
								]
							}),
							/* @__PURE__ */ o(Re, {
								size: "small",
								label: R.noteLabel,
								value: Se,
								onChange: (e) => B(e.target.value),
								fullWidth: !0
							}),
							/* @__PURE__ */ o(D, {
								sx: {
									display: "flex",
									justifyContent: "flex-end"
								},
								children: /* @__PURE__ */ o(T, {
									size: "small",
									variant: "contained",
									onClick: () => {
										let e = ze(me.record.status);
										Fe(me.employee, me.dateKey, e), he(null);
									},
									children: R.saveDetails
								})
							})
						] }) : null
					]
				}) : null
			}),
			/* @__PURE__ */ o(Je, {
				open: !!V,
				anchorEl: V?.anchorEl ?? null,
				onClose: () => Ce(null),
				anchorOrigin: {
					vertical: "bottom",
					horizontal: "center"
				},
				transformOrigin: {
					vertical: "top",
					horizontal: "center"
				},
				slotProps: { paper: { sx: {
					p: 1.5,
					width: 210,
					borderRadius: 2
				} } },
				children: V ? /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: .75
					},
					children: [/* @__PURE__ */ s(d, {
						variant: "caption",
						color: "text.secondary",
						sx: { fontWeight: 600 },
						children: [
							R.markAllPrefix,
							" (",
							V.dayLabel,
							")"
						]
					}), A.map((e) => /* @__PURE__ */ o(T, {
						size: "small",
						variant: "text",
						sx: { justifyContent: "flex-start" },
						onClick: () => Ie(V.dateKey, e),
						children: Me(e)
					}, e))]
				}) : null
			})
		]
	});
	return re ? /* @__PURE__ */ o(K, {
		variant: "outlined",
		sx: (e) => {
			if (e.surfaceStyle === "neumorphic" && e.neumorphic) return {
				p: 3,
				borderRadius: 3,
				boxShadow: e.neumorphic.raisedMd
			};
			let t = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			return t ? {
				p: 3,
				borderRadius: e.surfaceStyle === "liquid-glass" ? 4 : 3,
				boxShadow: t.shadowMd,
				backdropFilter: t.blur,
				WebkitBackdropFilter: t.blur
			} : e.surfaceStyle === "clay" && e.clay ? {
				p: 3,
				borderRadius: 4,
				boxShadow: e.clay.clayMd
			} : {
				p: 3,
				borderRadius: 2.5,
				boxShadow: (e.tokens?.spacing.shadows ?? i.spacing.shadows).sm
			};
		},
		children: nt
	}) : nt;
}
// src/components/Autocomplete.tsx
function wr({ label: e, options: t, value: n, defaultValue: r = "", placeholder: i = "Type to search...", onChange: a, error: s, helperText: c, disabled: l = !1, fullWidth: u = !0 }) {
	let [d, f] = x(r), p = n === void 0 ? d : n, m = t.find((e) => e.value === p) ?? null;
	return /* @__PURE__ */ o(et, {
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
		renderInput: (t) => /* @__PURE__ */ o(Re, {
			...t,
			label: e,
			placeholder: i,
			error: !!s,
			helperText: s ?? c
		})
	});
}
// src/components/AvatarGroup.tsx
var Tr = {
	sm: 32,
	md: 40,
	lg: 52
};
function Er(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : `${t[0][0]}${t[t.length - 1][0]}`.toUpperCase();
}
function Dr({ avatars: e, max: t = 4, size: n = "md" }) {
	let r = Tr[n];
	return /* @__PURE__ */ o(tt, {
		max: t,
		sx: {
			justifyContent: "flex-end",
			"& .MuiAvatar-root": {
				width: r,
				height: r,
				fontSize: n === "sm" ? "0.75rem" : "0.875rem"
			}
		},
		children: e.map((e, t) => /* @__PURE__ */ o(w, {
			src: e.src,
			alt: e.name,
			sx: {
				bgcolor: "primary.main",
				color: "primary.contrastText"
			},
			children: Er(e.name)
		}, `${e.name}-${t}`))
	});
}
// src/components/Badge.tsx
var Or = {
	neutral: "default",
	primary: "primary",
	success: "success",
	warning: "warning",
	error: "error",
	info: "info"
};
function kr(e, t) {
	switch (e) {
		case "primary": return {
			bgcolor: J(t.palette.mode === "dark" ? t.palette.primary.main : t.projectTheme?.colors.primary ?? t.palette.primary.main, .12),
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
function Ar({ label: e, tone: t = "neutral", variant: n = "solid", size: r = "sm" }) {
	let i = n === "soft";
	return /* @__PURE__ */ o(Z, {
		label: e,
		color: i ? "default" : Or[t],
		size: r === "sm" ? "small" : "medium",
		variant: n === "outlined" ? "outlined" : "filled",
		sx: i ? (e) => ({
			fontWeight: 600,
			...kr(t, e)
		}) : { fontWeight: 600 }
	});
}
// src/components/ChartPrimitives.tsx
function jr({ title: e, subtitle: t, actions: n, framed: r = !0, loading: a = !1, isEmpty: c = !1, emptyMessage: l = "No chart data available.", height: u = 260, children: f }) {
	let p = /* @__PURE__ */ s(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 2,
			width: "100%"
		},
		children: [e || t || n ? /* @__PURE__ */ s(D, {
			sx: {
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "space-between",
				gap: 2,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ s(D, {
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
			}), n ? /* @__PURE__ */ o(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1,
					flexShrink: 0
				},
				children: n
			}) : null]
		}) : null, a ? /* @__PURE__ */ s(D, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 1.5
			},
			children: [/* @__PURE__ */ o(q, {
				variant: "rounded",
				animation: "wave",
				width: "100%",
				height: u
			}), /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [
					/* @__PURE__ */ o(q, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					}),
					/* @__PURE__ */ o(q, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					}),
					/* @__PURE__ */ o(q, {
						variant: "text",
						animation: "wave",
						width: 84,
						height: 18
					})
				]
			})]
		}) : c ? /* @__PURE__ */ o(or, {
			title: l,
			icon: "chart",
			compact: !0
		}) : f]
	});
	return r ? /* @__PURE__ */ o(nt, {
		elevation: 0,
		sx: (e) => {
			if (e.surfaceStyle === "neumorphic" && e.neumorphic) return { boxShadow: e.neumorphic.raisedMd };
			let t = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			return t ? {
				boxShadow: t.shadowMd,
				backdropFilter: t.blur,
				WebkitBackdropFilter: t.blur
			} : e.surfaceStyle === "clay" && e.clay ? {
				borderRadius: 4,
				boxShadow: e.clay.clayMd
			} : { boxShadow: (e.tokens?.spacing.shadows ?? i.spacing.shadows).sm };
		},
		children: /* @__PURE__ */ o(rt, {
			sx: { p: 3 },
			children: p
		})
	}) : p;
}
function Mr({ items: e, onToggle: t, align: n = "left", direction: r = "row" }) {
	return e.length === 0 ? null : /* @__PURE__ */ o(D, {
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
			return /* @__PURE__ */ s(D, {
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
					"&:hover": n ? { bgcolor: J(t.palette.text.primary, .05) } : void 0
				}),
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "inline-flex",
						alignItems: "center",
						gap: .75,
						minWidth: 0
					},
					children: [/* @__PURE__ */ o(D, { sx: {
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
function Nr({ title: e, rows: t, x: n, y: r, containerWidth: i }) {
	if (t.length === 0) return null;
	let a = n > i * .65;
	return /* @__PURE__ */ s(K, {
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
			bgcolor: e.palette.mode === "dark" ? J(e.palette.background.paper, .96) : J(e.palette.background.paper, .98),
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
		}) : null, /* @__PURE__ */ o(D, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: .35
			},
			children: t.map((e, t) => /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 2
				},
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "inline-flex",
						alignItems: "center",
						gap: .75
					},
					children: [/* @__PURE__ */ o(D, { sx: {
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
var Pr = [
	"primary",
	"secondary",
	"success",
	"warning",
	"info",
	"error"
], Fr = [
	"#0EA5E9",
	"#EC4899",
	"#14B8A6",
	"#F59E0B",
	"#8B5CF6",
	"#10B981"
];
function Ir(e, t = {}) {
	if (t.color) return t.color;
	let n = t.tone ?? (t.index !== void 0 && t.index < Pr.length ? Pr[t.index] : void 0);
	if (n) switch (n) {
		case "primary": return e.palette.primary.main;
		case "secondary": return e.palette.secondary.main;
		case "success": return e.palette.success.main;
		case "warning": return e.palette.warning.main;
		case "error": return e.palette.error.main;
		case "info": return e.palette.info.main;
		case "neutral": return e.palette.mode === "dark" ? i.colors.neutral[400] : i.colors.neutral[500];
	}
	return Fr[(((t.index ?? 0) - Pr.length) % Fr.length + Fr.length) % Fr.length];
}
function Lr(e, t) {
	if (t) return t(e);
	let n = Math.abs(e);
	return n >= 1e9 ? `${(e / 1e9).toFixed(n % 1e9 == 0 ? 0 : 1)}B` : n >= 1e6 ? `${(e / 1e6).toFixed(n % 1e6 == 0 ? 0 : 1)}M` : n >= 1e4 ? `${(e / 1e3).toFixed(n % 1e3 == 0 ? 0 : 1)}K` : Number.isInteger(e) ? e.toLocaleString() : e.toLocaleString(void 0, { maximumFractionDigits: 2 });
}
function Rr(e, t) {
	return t ? t(e) : e.toLocaleString(void 0, { maximumFractionDigits: 2 });
}
function zr(e, t = 560) {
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
// src/components/BarChart.tsx
function Br({ categories: e, series: t, title: n, subtitle: r, actions: i, layout: a = "vertical", stacked: c = !1, height: l = 280, showGrid: u = !0, showLegend: d, showValues: f = !1, valueFormatter: p, barRadius: m = 6, framed: h = !0, loading: g = !1, emptyMessage: _ = "No bar chart data available.", onBarClick: v }) {
	let b = He(), [S, C] = x({}), w = y(() => t.map((e, t) => ({
		...e,
		key: e.id ?? `${e.name}-${t}`,
		originalIndex: t,
		resolvedColor: Ir(b, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [t, b]), T = y(() => w.filter((e) => !S[e.key]), [w, S]), E = (e) => {
		C((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, O = e.length === 0 || t.length === 0, k = d ?? t.length > 1, A = a === "horizontal", j = y(() => T.map((e) => ({
		id: e.key,
		label: e.name,
		data: e.data,
		color: e.resolvedColor,
		stack: c ? "total" : void 0,
		barLabel: f ? "value" : void 0,
		valueFormatter: (e) => e === null ? "" : Rr(e, p)
	})), [
		T,
		c,
		f,
		p
	]), M = (e) => Lr(e, p);
	return /* @__PURE__ */ s(jr, {
		title: n,
		subtitle: r,
		actions: i,
		framed: h,
		loading: g,
		isEmpty: O,
		emptyMessage: _,
		height: l,
		children: [/* @__PURE__ */ o(D, {
			sx: { width: "100%" },
			children: T.length === 0 ? /* @__PURE__ */ o(D, {
				sx: {
					height: l,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: "text.secondary",
					typography: "body2"
				},
				children: "All series hidden — click a legend item below to display."
			}) : /* @__PURE__ */ o(it, {
				height: l,
				layout: a,
				series: j,
				xAxis: A ? [{ valueFormatter: M }] : [{
					scaleType: "band",
					data: e
				}],
				yAxis: A ? [{
					scaleType: "band",
					data: e,
					width: 96
				}] : [{
					width: 52,
					valueFormatter: M
				}],
				grid: {
					horizontal: u && !A,
					vertical: u && A
				},
				borderRadius: m,
				hideLegend: !0,
				onItemClick: v ? (t, n) => {
					let r = T.find((e) => e.key === n.seriesId);
					if (!r) return;
					let i = n.dataIndex;
					v({
						category: e[i] ?? "",
						categoryIndex: i,
						seriesName: r.name,
						seriesIndex: r.originalIndex,
						value: r.data[i] ?? 0
					});
				} : void 0,
				margin: {
					top: 16,
					right: 16,
					bottom: 28,
					left: 8
				}
			})
		}), k ? /* @__PURE__ */ o(Mr, {
			items: w.map((e) => ({
				id: e.key,
				label: e.name,
				color: e.resolvedColor,
				hidden: !!S[e.key]
			})),
			onToggle: w.length > 1 ? E : void 0
		}) : null]
	});
}
// src/components/Banner.tsx
var Vr = {
	primary: "primary.main",
	info: "info.main",
	warning: "warning.main"
};
function Hr({ message: e, tone: t = "primary", actionLabel: n, onAction: r, onDismiss: i }) {
	return /* @__PURE__ */ s(D, {
		sx: {
			bgcolor: Vr[t],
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
			n && r ? /* @__PURE__ */ o(tr, {
				variant: "secondary",
				size: "sm",
				onClick: r,
				children: n
			}) : null,
			i ? /* @__PURE__ */ o(G, {
				"aria-label": "Dismiss announcement",
				onClick: i,
				size: "small",
				sx: {
					color: "inherit",
					position: "absolute",
					right: 8
				},
				children: /* @__PURE__ */ o(Bn, {})
			}) : null
		]
	});
}
// src/components/Breadcrumbs.tsx
function Ur({ items: e }) {
	return /* @__PURE__ */ o(at, {
		"aria-label": "breadcrumb",
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return r || !t.href ? /* @__PURE__ */ o(d, {
				color: r ? "text.primary" : "text.secondary",
				variant: "body2",
				sx: { fontWeight: r ? 600 : 400 },
				children: t.label
			}, t.label + n) : /* @__PURE__ */ o(ot, {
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
var Wr = {
	sm: 2,
	md: 3,
	lg: 4
};
function Gr({ title: e, subtitle: t, description: n, elevated: r = !1, padding: a = "md", actions: c, children: l }) {
	let u = Wr[a];
	return /* @__PURE__ */ s(nt, {
		elevation: r ? 3 : 0,
		sx: (e) => {
			if (e.surfaceStyle === "neumorphic" && e.neumorphic) return { boxShadow: r ? e.neumorphic.raisedLg : e.neumorphic.raisedMd };
			let t = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			if (t) {
				let n = e.surfaceStyle === "liquid-glass";
				return {
					backgroundColor: r ? t.surfaceElevated : t.surface,
					backgroundImage: n ? r ? e.liquidGlass?.sheenElevated : e.liquidGlass?.sheen : void 0,
					backdropFilter: t.blur,
					WebkitBackdropFilter: t.blur,
					boxShadow: r ? t.shadowLg : t.shadowMd
				};
			}
			if (e.surfaceStyle === "clay" && e.clay) return { boxShadow: r ? e.clay.clayLg : e.clay.clayMd };
			let n = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return { boxShadow: r ? n.lg : n.sm };
		},
		children: [/* @__PURE__ */ s(rt, {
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
				l ? /* @__PURE__ */ o(D, {
					sx: { mt: e || n ? 1 : 0 },
					children: l
				}) : null
			]
		}), c ? /* @__PURE__ */ o(st, {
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
function Kr({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(lt, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(ct, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/CodeBlock.tsx
function qr({ code: e, language: t, title: n, showCopy: r = !0 }) {
	let [a, c] = x(!1);
	async function l() {
		try {
			await navigator.clipboard.writeText(e), c(!0), setTimeout(() => c(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(K, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: [n || t || r ? /* @__PURE__ */ s(D, {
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
			}), r ? /* @__PURE__ */ o(T, {
				size: "small",
				variant: "text",
				onClick: l,
				children: a ? "Copied" : "Copy"
			}) : null]
		}) : null, /* @__PURE__ */ o(D, {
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
// src/components/CommandPalette.tsx
function Jr({ label: e }) {
	return /* @__PURE__ */ o(D, {
		component: "kbd",
		sx: (e) => ({
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			minWidth: 20,
			height: 20,
			px: .65,
			borderRadius: .75,
			border: 1,
			borderColor: "divider",
			bgcolor: e.palette.mode === "dark" ? J(e.palette.common.white, .06) : J(e.palette.common.black, .04),
			fontFamily: "inherit",
			fontSize: "0.7rem",
			fontWeight: 600,
			lineHeight: 1,
			color: "text.secondary"
		}),
		children: e
	});
}
function Yr({ items: e, open: t, defaultOpen: n = !1, onOpenChange: r, enableHotkey: i = !0, showTrigger: c = !1, triggerLabel: l = "Search commands...", placeholder: u = "Type a command or search...", emptyMessage: f = "No matching commands.", maxHeight: p = 360 }) {
	let m = He(), [g, v] = x(n), S = t !== void 0, C = S ? t : g, [w, T] = x(""), [E, O] = x(0), k = b(null), A = h((e) => {
		S || v(e), r?.(e), e || (T(""), O(0));
	}, [S, r]);
	_(() => {
		if (!i) return;
		let e = (e) => {
			(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && (e.preventDefault(), A(!C));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		i,
		C,
		A
	]), _(() => {
		if (C) {
			let e = setTimeout(() => k.current?.focus(), 20);
			return () => clearTimeout(e);
		}
	}, [C]);
	let j = y(() => {
		let t = w.trim().toLowerCase();
		return t ? e.filter((e) => [
			e.label,
			e.description ?? "",
			e.group ?? "",
			...e.keywords ?? []
		].some((e) => e.toLowerCase().includes(t))) : e;
	}, [e, w]), M = y(() => {
		let e = [], t = /* @__PURE__ */ new Map();
		return j.forEach((n, r) => {
			let i = n.group ?? "Commands", a = t.get(i);
			a || (a = [], t.set(i, a), e.push({
				group: i,
				entries: a
			})), a.push({
				item: n,
				flatIndex: r
			});
		}), e;
	}, [j]);
	_(() => {
		O(0);
	}, [w]);
	let ee = (e) => {
		if (j.length === 0) return;
		let t = E;
		for (let n = 0; n < j.length; n += 1) if (t = (t + e + j.length) % j.length, !j[t]?.disabled) {
			O(t);
			return;
		}
	}, te = (e) => {
		e && !e.disabled && (A(!1), e.onSelect());
	};
	return /* @__PURE__ */ s(a, { children: [c ? /* @__PURE__ */ s(D, {
		component: "button",
		type: "button",
		onClick: () => A(!0),
		sx: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: 2,
			px: 1.5,
			py: .75,
			minWidth: 220,
			borderRadius: 1.5,
			border: 1,
			borderColor: "divider",
			bgcolor: "background.paper",
			color: "text.secondary",
			cursor: "pointer",
			fontFamily: "inherit",
			transition: "border-color 150ms ease, background-color 150ms ease",
			"&:hover": {
				borderColor: "text.secondary",
				bgcolor: J(m.palette.action.hover, .5)
			}
		},
		children: [/* @__PURE__ */ s(D, {
			sx: {
				display: "inline-flex",
				alignItems: "center",
				gap: 1
			},
			children: [/* @__PURE__ */ o(dt, { sx: { fontSize: 18 } }), /* @__PURE__ */ o(d, {
				variant: "body2",
				children: l
			})]
		}), i ? /* @__PURE__ */ s(D, {
			sx: {
				display: "inline-flex",
				alignItems: "center",
				gap: .4
			},
			children: [/* @__PURE__ */ o(Jr, { label: "⌘" }), /* @__PURE__ */ o(Jr, { label: "K" })]
		}) : null]
	}) : null, /* @__PURE__ */ s(ft, {
		open: C,
		onClose: () => A(!1),
		fullWidth: !0,
		maxWidth: "sm",
		"aria-label": "Command palette",
		onKeyDown: (e) => {
			if (e.key === "ArrowDown") e.preventDefault(), ee(1);
			else if (e.key === "ArrowUp") e.preventDefault(), ee(-1);
			else if (e.key === "Enter") {
				let t = j[E];
				t && !t.disabled && (e.preventDefault(), te(t));
			}
		},
		slotProps: { paper: { sx: {
			borderRadius: 2.5,
			overflow: "hidden",
			alignSelf: "flex-start",
			mt: {
				xs: 4,
				sm: 10
			}
		} } },
		children: [
			/* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1.25,
					px: 2,
					py: 1.25,
					borderBottom: 1,
					borderColor: "divider"
				},
				children: [
					/* @__PURE__ */ o(dt, { sx: {
						color: "text.secondary",
						fontSize: 20
					} }),
					/* @__PURE__ */ o(pt, {
						inputRef: k,
						value: w,
						onChange: (e) => T(e.target.value),
						placeholder: u,
						fullWidth: !0,
						inputProps: { "aria-label": u },
						sx: { fontSize: "0.95rem" }
					}),
					w ? /* @__PURE__ */ o(G, {
						size: "small",
						"aria-label": "Clear query",
						onClick: () => T(""),
						children: /* @__PURE__ */ o(ut, { fontSize: "small" })
					}) : null
				]
			}),
			/* @__PURE__ */ o(D, {
				sx: {
					maxHeight: p,
					overflowY: "auto",
					p: 1
				},
				children: j.length === 0 ? /* @__PURE__ */ o(or, {
					title: f,
					icon: "search",
					compact: !0
				}) : /* @__PURE__ */ o(mt, {
					disablePadding: !0,
					children: M.map((e, t) => /* @__PURE__ */ s(D, {
						sx: { mt: +(t > 0) },
						children: [/* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							sx: {
								display: "block",
								px: 1.25,
								py: .5,
								fontWeight: 600,
								textTransform: "uppercase",
								letterSpacing: "0.05em"
							},
							children: e.group
						}), e.entries.map(({ item: e, flatIndex: t }) => {
							let n = t === E, r = typeof e.icon == "string" ? /* @__PURE__ */ o(ar, {
								name: e.icon,
								size: "sm",
								tone: "muted"
							}) : e.icon;
							return /* @__PURE__ */ s(ht, {
								selected: n,
								disabled: e.disabled,
								onMouseEnter: () => O(t),
								onClick: () => te(e),
								sx: {
									borderRadius: 1.5,
									px: 1.25,
									py: 1,
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1.5
								},
								children: [/* @__PURE__ */ s(D, {
									sx: {
										display: "flex",
										alignItems: "center",
										gap: 1.25,
										minWidth: 0
									},
									children: [r ? /* @__PURE__ */ o(D, {
										sx: {
											display: "flex",
											flexShrink: 0
										},
										children: r
									}) : null, /* @__PURE__ */ s(D, {
										sx: { minWidth: 0 },
										children: [/* @__PURE__ */ o(d, {
											variant: "body2",
											sx: {
												fontWeight: 500,
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: e.label
										}), e.description ? /* @__PURE__ */ o(d, {
											variant: "caption",
											color: "text.secondary",
											sx: {
												display: "block",
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: e.description
										}) : null]
									})]
								}), e.shortcut && e.shortcut.length > 0 ? /* @__PURE__ */ o(D, {
									sx: {
										display: "inline-flex",
										alignItems: "center",
										gap: .4,
										flexShrink: 0
									},
									children: e.shortcut.map((e, t) => /* @__PURE__ */ o(Jr, { label: e }, `${e}-${t}`))
								}) : null]
							}, e.id);
						})]
					}, e.group))
				})
			}),
			/* @__PURE__ */ o(qe, {}),
			/* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					px: 2,
					py: 1,
					bgcolor: J(m.palette.action.hover, .35)
				},
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 2
					},
					children: [/* @__PURE__ */ s(D, {
						sx: {
							display: "inline-flex",
							alignItems: "center",
							gap: .6
						},
						children: [
							/* @__PURE__ */ o(Jr, { label: "↑" }),
							/* @__PURE__ */ o(Jr, { label: "↓" }),
							/* @__PURE__ */ o(d, {
								variant: "caption",
								color: "text.secondary",
								children: "Navigate"
							})
						]
					}), /* @__PURE__ */ s(D, {
						sx: {
							display: "inline-flex",
							alignItems: "center",
							gap: .6
						},
						children: [/* @__PURE__ */ o(Jr, { label: "↵" }), /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: "Select"
						})]
					})]
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "inline-flex",
						alignItems: "center",
						gap: .6
					},
					children: [/* @__PURE__ */ o(Jr, { label: "Esc" }), /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: "Close"
					})]
				})]
			})
		]
	})] });
}
// src/components/Modal.tsx
function Xr({ open: e, onClose: t, title: n, description: r, size: i = "sm", actions: a, children: c }) {
	return /* @__PURE__ */ s(ft, {
		open: e,
		onClose: t,
		maxWidth: i,
		fullWidth: !0,
		children: [
			n ? /* @__PURE__ */ o(vt, { children: n }) : null,
			/* @__PURE__ */ s(_t, {
				dividers: !!n,
				children: [r ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 2 },
					children: r
				}) : null, c]
			}),
			a ? /* @__PURE__ */ o(gt, { children: a }) : null
		]
	});
}
// src/components/Stack.tsx
var Zr = {
	xs: .5,
	sm: 1,
	md: 2,
	lg: 3,
	xl: 4
}, Qr = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	stretch: "stretch"
}, $r = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	between: "space-between"
};
function ei({ children: e, direction: t = "column", gap: n = "md", align: r = "stretch", justify: i = "start", wrap: a = !1 }) {
	return /* @__PURE__ */ o(yt, {
		direction: t,
		spacing: Zr[n],
		sx: {
			alignItems: Qr[r],
			justifyContent: $r[i],
			flexWrap: a ? "wrap" : "nowrap"
		},
		children: e
	});
}
// src/components/ConfirmDialog.tsx
function ti({ open: e, onClose: t, onConfirm: n, title: r, message: i, confirmLabel: a = "Confirm", cancelLabel: c = "Cancel", tone: l = "primary", loading: u = !1 }) {
	return /* @__PURE__ */ o(Xr, {
		open: e,
		onClose: t,
		title: r,
		size: "sm",
		actions: /* @__PURE__ */ s(ei, {
			direction: "row",
			gap: "sm",
			children: [/* @__PURE__ */ o(tr, {
				variant: "ghost",
				onClick: t,
				disabled: u,
				children: c
			}), /* @__PURE__ */ o(tr, {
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
var ni = {
	none: 0,
	sm: 2,
	md: 4,
	lg: 6
};
function ri({ children: e, maxWidth: t = "lg", padding: n = "md" }) {
	return /* @__PURE__ */ o(bt, {
		maxWidth: t,
		sx: { py: ni[n] },
		children: e
	});
}
// src/components/ErrorState.tsx
var ii = {
	detailsTitle: "Technical Diagnostics",
	showDetails: "Show technical details",
	hideDetails: "Hide technical details",
	copy: "Copy",
	copied: "Copied",
	errorCodePrefix: "Error"
}, ai = {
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
function oi({ variant: e = "generic", title: t, message: n, errorCode: r, technicalDetails: a, retryLabel: c = "Try Again", onRetry: l, retrying: u = !1, secondaryActionLabel: f, onSecondaryAction: p, compact: m = !1, labels: h, presetOverrides: g }) {
	let [_, v] = x(!1), [y, b] = x(!1), S = {
		...ii,
		...h
	}, C = ai[e], w = {
		icon: C.icon,
		title: g?.[e]?.title ?? C.title,
		message: g?.[e]?.message ?? C.message
	};
	async function T() {
		if (a) try {
			await navigator.clipboard.writeText(a), b(!0), setTimeout(() => b(!1), 1800);
		} catch {}
	}
	return /* @__PURE__ */ s(K, {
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
			/* @__PURE__ */ o(D, {
				sx: (e) => ({
					width: 52,
					height: 52,
					borderRadius: "50%",
					bgcolor: J(e.palette.error.main, .1),
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}),
				children: /* @__PURE__ */ o(ar, {
					name: w.icon,
					size: "lg",
					tone: "error"
				})
			}),
			r === void 0 ? null : /* @__PURE__ */ o(Z, {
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
			l || f && p || a ? /* @__PURE__ */ s(D, {
				sx: {
					mt: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 1,
					flexWrap: "wrap"
				},
				children: [
					l ? /* @__PURE__ */ o(tr, {
						variant: "primary",
						size: "sm",
						loading: u,
						onClick: l,
						children: c
					}) : null,
					f && p ? /* @__PURE__ */ o(tr, {
						variant: "outlined",
						size: "sm",
						onClick: p,
						children: f
					}) : null,
					a ? /* @__PURE__ */ o(tr, {
						variant: "ghost",
						size: "sm",
						onClick: () => v((e) => !e),
						children: _ ? S.hideDetails : S.showDetails
					}) : null
				]
			}) : null,
			a ? /* @__PURE__ */ o(xt, {
				in: _,
				sx: {
					width: "100%",
					maxWidth: 640
				},
				children: /* @__PURE__ */ s(D, {
					sx: {
						mt: 1.5,
						border: 1,
						borderColor: "divider",
						borderRadius: 2,
						textAlign: "left",
						overflow: "hidden",
						bgcolor: "action.hover"
					},
					children: [/* @__PURE__ */ s(D, {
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
						}), /* @__PURE__ */ o(tr, {
							variant: "ghost",
							size: "sm",
							onClick: T,
							children: y ? S.copied : S.copy
						})]
					}), /* @__PURE__ */ o(D, {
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
function si({ loading: e, label: t = "Loading...", description: n, fullScreen: r = !1, blur: i = !0, children: c }) {
	let l = /* @__PURE__ */ s(D, {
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
			/* @__PURE__ */ o(E, {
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
	return r ? /* @__PURE__ */ s(a, { children: [c, /* @__PURE__ */ o(St, {
		open: e,
		sx: {
			zIndex: 1500,
			backdropFilter: i ? "blur(3px)" : void 0
		},
		children: l
	})] }) : /* @__PURE__ */ s(D, {
		sx: { position: "relative" },
		children: [c, e ? /* @__PURE__ */ o(D, {
			sx: (e) => ({
				position: "absolute",
				inset: 0,
				zIndex: 10,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				bgcolor: J(e.palette.background.paper, .72),
				backdropFilter: i ? "blur(2px)" : void 0,
				borderRadius: "inherit"
			}),
			children: l
		}) : null]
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
}, ci = {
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
function li(e) {
	let t = e == null ? "" : String(e);
	return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
}
function ui(e, t, n) {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i);
}
function di({ title: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingOverlay: c = !1, loadingText: l, error: u = null, errorDetails: f, onRetry: p, emptyMessage: m, emptyState: h, searchable: g = !1, searchPlaceholder: _, exportable: v = !1, exportFileName: b = "export", selectable: S = !1, selectedKeys: C, onSelectionChange: w, bulkActions: E = [], rowActions: O, columnToggle: k = !1, densityToggle: A = !1, density: j = "comfortable", pageSize: M = 10, pageSizeOptions: ee, striped: te = !1, stickyHeader: ne = !1, toolbarActions: re, onRowClick: N, labels: P }) {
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
		rowsPerPage: P?.pagination?.rowsPerPage ?? ci.rowsPerPage,
		displayedRows: P?.pagination?.displayedRows ?? ci.displayedRows,
		getItemAriaLabel: P?.pagination?.getItemAriaLabel ?? ci.getItemAriaLabel
	}, [L, R] = x(""), [ie, ae] = x(null), [z, oe] = x("asc"), [se, ce] = x(0), [le, ue] = x(M), [de, fe] = x(j), [pe, me] = x(() => t.filter((e) => e.hidden).map((e) => e.key)), [he, ge] = x([]), [_e, ve] = x(null), [ye, be] = x(null), [xe, Se] = x(null), B = C === void 0 ? he : C, V = y(() => t.filter((e) => !pe.includes(e.key)), [t, pe]);
	function Ce(e) {
		return typeof r == "function" ? r(e) : String(e[r]);
	}
	let we = y(() => {
		let e = L.trim().toLowerCase();
		return e ? n.filter((n) => t.some((t) => {
			let r = n[t.key];
			return r != null && String(r).toLowerCase().includes(e);
		})) : n;
	}, [
		n,
		t,
		L
	]), H = y(() => ie ? [...we].sort((e, t) => {
		let n = e[ie], r = t[ie];
		if (n === r) return 0;
		if (n == null) return 1;
		if (r == null) return -1;
		let i = typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r));
		return z === "asc" ? i : -i;
	}) : we, [
		we,
		ie,
		z
	]), Te = y(() => {
		if (le <= 0) return H;
		let e = se * le;
		return H.slice(e, e + le);
	}, [
		H,
		se,
		le
	]), U = y(() => n.filter((e) => {
		let t = typeof r == "function" ? r(e) : String(e[r]);
		return B.includes(t);
	}), [
		n,
		B,
		r
	]);
	function Ee(e) {
		C === void 0 && ge(e);
		let t = n.filter((t) => e.includes(Ce(t)));
		w?.(e, t);
	}
	function De(e) {
		ie === e ? oe((e) => e === "asc" ? "desc" : "asc") : (ae(e), oe("asc")), ce(0);
	}
	function Oe(e) {
		let t = U.length > 0 ? U : H;
		if (e === "csv") {
			let e = V.map((e) => li(e.label)).join(","), n = t.map((e) => V.map((t) => {
				let n = e[t.key];
				return li(t.exportValue ? t.exportValue(n, e) : n);
			}).join(","));
			ui(`${b}.csv`, [e, ...n].join("\n"), "text/csv;charset=utf-8;");
		} else {
			let e = t.map((e) => {
				let t = {};
				return V.forEach((n) => {
					let r = e[n.key];
					t[n.key] = n.exportValue ? n.exportValue(r, e) : r;
				}), t;
			});
			ui(`${b}.json`, JSON.stringify(e, null, 2), "application/json;charset=utf-8;");
		}
		ve(null);
	}
	let W = Te.map(Ce), ke = W.length > 0 && W.every((e) => B.includes(e)), Ae = W.some((e) => B.includes(e)) && !ke, je = !!e || g || v || k || A || !!re, Me = ee && ee.length > 0 ? ee : Array.from(/* @__PURE__ */ new Set([
		le,
		10,
		25,
		50
	])).sort((e, t) => e - t), Ne = V.length + +!!S + +!!O;
	return /* @__PURE__ */ s(K, {
		variant: "outlined",
		sx: {
			overflow: "hidden",
			borderRadius: 2
		},
		children: [
			je ? /* @__PURE__ */ s(D, {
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
				children: [/* @__PURE__ */ s(D, {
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
					}) : null, g ? /* @__PURE__ */ o(D, {
						sx: {
							flex: 1,
							maxWidth: 360
						},
						children: /* @__PURE__ */ o(sr, {
							placeholder: F.searchPlaceholder,
							value: L,
							onChange: (e) => {
								R(e), ce(0);
							}
						})
					}) : null]
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						re,
						A ? /* @__PURE__ */ o(T, {
							size: "small",
							variant: "outlined",
							onClick: () => fe((e) => e === "comfortable" ? "compact" : "comfortable"),
							children: de === "compact" ? F.densityComfortable : F.densityCompact
						}) : null,
						k ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(T, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(qn, {}),
							onClick: (e) => be(e.currentTarget),
							children: F.columns
						}), /* @__PURE__ */ o(Ct, {
							anchorEl: ye,
							open: !!ye,
							onClose: () => be(null),
							children: t.map((e) => {
								let n = !pe.includes(e.key);
								return /* @__PURE__ */ s(wt, {
									onClick: () => {
										me((r) => n ? r.length < t.length - 1 ? [...r, e.key] : r : r.filter((t) => t !== e.key));
									},
									children: [/* @__PURE__ */ o(ct, {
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
						v ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(T, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ o(Gn, {}),
							disabled: H.length === 0,
							onClick: (e) => ve(e.currentTarget),
							children: U.length > 0 ? F.exportWithCount(U.length) : F.export
						}), /* @__PURE__ */ s(Ct, {
							anchorEl: _e,
							open: !!_e,
							onClose: () => ve(null),
							children: [/* @__PURE__ */ o(wt, {
								onClick: () => Oe("csv"),
								children: F.exportCsv
							}), /* @__PURE__ */ o(wt, {
								onClick: () => Oe("json"),
								children: F.exportJson
							})]
						})] }) : null
					]
				})]
			}) : null,
			S && U.length > 0 ? /* @__PURE__ */ s(D, {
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
					children: F.selectedCount(U.length)
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [E.map((e, t) => /* @__PURE__ */ o(T, {
						size: "small",
						variant: e.tone === "outlined" ? "outlined" : "contained",
						color: e.tone === "danger" ? "error" : "primary",
						onClick: () => e.onClick(U),
						children: e.label
					}, `${e.label}-${t}`)), /* @__PURE__ */ o(T, {
						size: "small",
						variant: "text",
						onClick: () => Ee([]),
						children: F.clearSelection
					})]
				})]
			}) : null,
			/* @__PURE__ */ o(si, {
				loading: c,
				label: F.loading,
				children: /* @__PURE__ */ o(Ze, {
					sx: ne ? { maxHeight: 460 } : void 0,
					children: /* @__PURE__ */ s(Ye, {
						stickyHeader: ne,
						size: de === "compact" ? "small" : "medium",
						children: [/* @__PURE__ */ o(Qe, { children: /* @__PURE__ */ s($e, { children: [
							S ? /* @__PURE__ */ o(Y, {
								padding: "checkbox",
								sx: { bgcolor: "background.paper" },
								children: /* @__PURE__ */ o(ct, {
									size: "small",
									indeterminate: Ae,
									checked: ke,
									onChange: (e) => {
										e.target.checked ? Ee(Array.from(/* @__PURE__ */ new Set([...B, ...W]))) : Ee(B.filter((e) => !W.includes(e)));
									}
								})
							}) : null,
							V.map((e) => /* @__PURE__ */ o(Y, {
								align: e.align ?? "left",
								sx: {
									width: e.width,
									fontWeight: 600,
									bgcolor: "background.paper"
								},
								children: e.sortable ? /* @__PURE__ */ o(Et, {
									active: ie === e.key,
									direction: ie === e.key ? z : "asc",
									onClick: () => De(e.key),
									children: e.label
								}) : e.label
							}, e.key)),
							O ? /* @__PURE__ */ o(Y, {
								align: "right",
								sx: {
									width: 52,
									bgcolor: "background.paper"
								}
							}) : null
						] }) }), /* @__PURE__ */ o(Xe, { children: i ? Array.from({ length: Math.min(le, 5) }).map((e, t) => /* @__PURE__ */ o($e, { children: /* @__PURE__ */ o(Y, {
							colSpan: Ne,
							children: /* @__PURE__ */ o(cr, {
								variant: "text",
								height: 22
							})
						}) }, `skeleton-${t}`)) : u ? /* @__PURE__ */ o($e, { children: /* @__PURE__ */ o(Y, {
							colSpan: Ne,
							sx: { p: 0 },
							children: /* @__PURE__ */ o(oi, {
								compact: !0,
								variant: "server",
								title: F.errorTitle,
								message: u,
								technicalDetails: f,
								retryLabel: F.retry,
								onRetry: p
							})
						}) }) : Te.length === 0 ? /* @__PURE__ */ o($e, { children: /* @__PURE__ */ o(Y, {
							colSpan: Ne,
							sx: { p: 0 },
							children: L.trim() ? /* @__PURE__ */ o(or, {
								compact: !0,
								icon: "search",
								title: F.noResultsTitle,
								description: F.noResultsDescription(L.trim()),
								actionLabel: F.clearSearch,
								onAction: () => {
									R(""), ce(0);
								}
							}) : /* @__PURE__ */ o(or, {
								compact: !0,
								icon: h?.icon ?? "inventory",
								title: h?.title ?? F.empty,
								description: h?.description,
								actionLabel: h?.actionLabel,
								onAction: h?.onAction,
								secondaryActionLabel: h?.secondaryActionLabel,
								onSecondaryAction: h?.onSecondaryAction
							})
						}) }) : Te.map((e, t) => {
							let n = Ce(e), r = B.includes(n), i = O ? O(e) : [];
							return /* @__PURE__ */ s($e, {
								hover: !!N,
								selected: r,
								onClick: N ? () => N(e) : void 0,
								sx: {
									cursor: N ? "pointer" : "default",
									bgcolor: te && !r && t % 2 == 1 ? "action.hover" : void 0
								},
								children: [
									S ? /* @__PURE__ */ o(Y, {
										padding: "checkbox",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ o(ct, {
											size: "small",
											checked: r,
											onChange: (e) => {
												e.target.checked ? Ee([...B, n]) : Ee(B.filter((e) => e !== n));
											}
										})
									}) : null,
									V.map((t) => {
										let n = e[t.key];
										return /* @__PURE__ */ o(Y, {
											align: t.align ?? "left",
											children: t.render ? t.render(n, e) : n == null ? "—" : String(n)
										}, t.key);
									}),
									O ? /* @__PURE__ */ o(Y, {
										align: "right",
										onClick: (e) => e.stopPropagation(),
										children: i.length > 0 ? /* @__PURE__ */ o(G, {
											"aria-label": F.rowActionsAriaLabel,
											size: "small",
											onClick: (e) => Se({
												anchor: e.currentTarget,
												actions: i
											}),
											children: /* @__PURE__ */ o(Kn, {})
										}) : null
									}) : null
								]
							}, n);
						}) })]
					})
				})
			}),
			xe ? /* @__PURE__ */ o(Ct, {
				anchorEl: xe.anchor,
				open: !0,
				onClose: () => Se(null),
				children: xe.actions.map((e, t) => /* @__PURE__ */ o(wt, {
					disabled: e.disabled,
					sx: e.tone === "danger" ? { color: "error.main" } : void 0,
					onClick: () => {
						Se(null), e.onClick();
					},
					children: e.label
				}, `${e.label}-${t}`))
			}) : null,
			!u && le > 0 && H.length > 0 ? /* @__PURE__ */ o(Tt, {
				component: "div",
				count: H.length,
				page: se,
				onPageChange: (e, t) => ce(t),
				rowsPerPage: le,
				rowsPerPageOptions: Me,
				onRowsPerPageChange: (e) => {
					ue(parseInt(e.target.value, 10)), ce(0);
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
function fi({ label: e, name: t, value: n, defaultValue: r, min: i, max: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(Re, {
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
// src/components/DatePicker.tsx
function pi(e) {
	if (!e) return null;
	let t = At(e, "YYYY-MM-DD", !0);
	if (t.isValid()) return t;
	let n = At(e);
	return n.isValid() ? n : null;
}
function mi({ label: e, name: t, value: n, defaultValue: r = "", onChange: i, minDate: a, maxDate: s, disableFuture: c = !1, disablePast: l = !1, disabledDates: u = [], clearable: d = !0, format: f = "MMM D, YYYY", error: p, helperText: m, required: h = !1, disabled: g = !1, fullWidth: _ = !0 }) {
	let [v, b] = x(r), S = n !== void 0, C = S ? n : v, w = y(() => new Set(u), [u]), T = y(() => pi(C), [C]), E = y(() => a ? pi(a) ?? void 0 : void 0, [a]), D = y(() => s ? pi(s) ?? void 0 : void 0, [s]);
	return /* @__PURE__ */ o(kt, {
		dateAdapter: Dt,
		children: /* @__PURE__ */ o(Ot, {
			label: e,
			name: t,
			value: T,
			onChange: (e) => {
				let t = e && e.isValid() ? e.format("YYYY-MM-DD") : "";
				S || b(t), i?.(t);
			},
			minDate: E,
			maxDate: D,
			disableFuture: c,
			disablePast: l,
			shouldDisableDate: w.size > 0 ? (e) => w.has(e.format("YYYY-MM-DD")) : void 0,
			format: f,
			disabled: g,
			slotProps: {
				field: { clearable: d },
				actionBar: { actions: d ? ["today", "clear"] : ["today"] },
				textField: {
					size: "small",
					fullWidth: _,
					required: h,
					error: !!p,
					helperText: p ?? m
				}
			}
		})
	});
}
// src/components/CalendarGrid.tsx
function hi({ year: e, month: t, weekStartsOn: n = 1, locale: r, selectedDate: i, rangeStart: a, rangeEnd: c, hoverDate: l, minDate: u, maxDate: f, disabledDates: p, showPrevArrow: m = !0, showNextArrow: h = !0, onPrevMonth: g, onNextMonth: _, onSelectDate: v, onHoverDate: b }) {
	let x = He(), S = Q(/* @__PURE__ */ new Date()), C = y(() => hr(e, t, n), [
		e,
		t,
		n
	]), w = y(() => mr(pr(new Date(e, t, 1), n)).map((e) => new Intl.DateTimeFormat(r, { weekday: "short" }).format(e).slice(0, 2)), [
		e,
		t,
		n,
		r
	]), T = y(() => new Intl.DateTimeFormat(r, {
		month: "long",
		year: "numeric"
	}).format(new Date(e, t, 1)), [
		e,
		t,
		r
	]), E = y(() => {
		if (!a) return;
		let e = c || l;
		return e && e < a ? e : a;
	}, [
		a,
		c,
		l
	]), O = y(() => {
		if (!a) return;
		let e = c || l;
		return e ? e < a ? a : e : a;
	}, [
		a,
		c,
		l
	]), k = (e) => !!(u && e < u || f && e > f || p?.has(e));
	return /* @__PURE__ */ s(D, {
		sx: {
			width: 268,
			userSelect: "none"
		},
		children: [
			/* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					mb: 1,
					px: .25
				},
				children: [
					m ? /* @__PURE__ */ o(G, {
						size: "small",
						"aria-label": "Previous month",
						onClick: g,
						children: /* @__PURE__ */ o(Ue, { fontSize: "small" })
					}) : /* @__PURE__ */ o(D, { sx: { width: 28 } }),
					/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: T
					}),
					h ? /* @__PURE__ */ o(G, {
						size: "small",
						"aria-label": "Next month",
						onClick: _,
						children: /* @__PURE__ */ o(We, { fontSize: "small" })
					}) : /* @__PURE__ */ o(D, { sx: { width: 28 } })
				]
			}),
			/* @__PURE__ */ o(D, {
				sx: {
					display: "grid",
					gridTemplateColumns: "repeat(7, 1fr)",
					gap: .25,
					mb: .5
				},
				children: w.map((e, t) => /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					align: "center",
					sx: {
						fontWeight: 600,
						py: .5
					},
					children: e
				}, t))
			}),
			/* @__PURE__ */ o(D, {
				sx: {
					display: "grid",
					gridTemplateColumns: "repeat(7, 1fr)",
					rowGap: .25
				},
				onMouseLeave: () => b?.(null),
				children: C.map((e) => {
					let n = Q(e), r = e.getMonth() === t, a = k(n), s = n === S, c = i === n || E === n || O === n;
					return /* @__PURE__ */ o(D, {
						sx: {
							position: "relative",
							display: "flex",
							justifyContent: "center",
							bgcolor: E && O && n > E && n < O ? J(x.palette.primary.main, .12) : "transparent",
							borderTopLeftRadius: E === n ? 999 : 0,
							borderBottomLeftRadius: E === n ? 999 : 0,
							borderTopRightRadius: O === n ? 999 : 0,
							borderBottomRightRadius: O === n ? 999 : 0
						},
						children: /* @__PURE__ */ o(D, {
							component: "button",
							type: "button",
							disabled: a,
							"aria-label": n,
							"aria-pressed": c,
							onClick: () => v(n),
							onMouseEnter: () => b?.(n),
							sx: {
								width: 36,
								height: 34,
								borderRadius: 999,
								border: s && !c ? 1 : 0,
								borderColor: "primary.main",
								bgcolor: c ? x.palette.primary.main : "transparent",
								color: a ? "text.disabled" : c ? x.palette.primary.contrastText : r ? "text.primary" : "text.disabled",
								fontWeight: c || s ? 700 : 400,
								fontSize: "0.8rem",
								fontVariantNumeric: "tabular-nums",
								cursor: a ? "not-allowed" : "pointer",
								fontFamily: "inherit",
								transition: "background-color 120ms ease",
								"&:hover": !a && !c ? { bgcolor: J(x.palette.primary.main, .14) } : void 0
							},
							children: e.getDate()
						})
					}, n);
				})
			})
		]
	});
}
// src/components/DateRangePicker.tsx
var gi = {
	start: "",
	end: ""
};
function _i(e) {
	let t = Q(e), n = new Date(e.getFullYear(), e.getMonth(), 1), r = new Date(e.getFullYear(), e.getMonth() - 1, 1), i = new Date(e.getFullYear(), e.getMonth(), 0);
	return [
		{
			label: "Today",
			range: {
				start: t,
				end: t
			}
		},
		{
			label: "Last 7 days",
			range: {
				start: Q(dr(e, -6)),
				end: t
			}
		},
		{
			label: "Last 30 days",
			range: {
				start: Q(dr(e, -29)),
				end: t
			}
		},
		{
			label: "This month",
			range: {
				start: Q(n),
				end: t
			}
		},
		{
			label: "Last month",
			range: {
				start: Q(r),
				end: Q(i)
			}
		}
	];
}
function vi({ label: e, name: t, value: n, defaultValue: r = gi, onChange: i, presets: c = !0, placeholder: l = "Select date range", minDate: u, maxDate: f, disableFuture: p = !1, weekStartsOn: m = 1, clearable: h = !0, calendars: g = 2, locale: _, error: v, helperText: b, required: S = !1, disabled: C = !1, fullWidth: w = !0 }) {
	let [E, O] = x(r), k = n !== void 0, A = k ? n : E, j = y(() => /* @__PURE__ */ new Date(), []), M = Q(j), ee = y(() => p ? f && f < M ? f : M : f, [
		f,
		p,
		M
	]), te = y(() => c === !1 ? [] : Array.isArray(c) ? c : _i(j), [c, j]), [ne, re] = x(null), [N, P] = x(""), [F, I] = x(null), [L, R] = x(() => {
		let e = ur(A.start) ? lr(A.start) : j;
		return {
			year: e.getFullYear(),
			month: e.getMonth()
		};
	}), ie = y(() => fr(L.year, L.month, 1), [L]), ae = (e) => {
		k || O(e), i?.(e);
	}, z = (e) => {
		if (C) return;
		let t = ur(A.start) ? lr(A.start) : j;
		R({
			year: t.getFullYear(),
			month: t.getMonth()
		}), P(""), I(null), re(e.currentTarget);
	}, oe = (e) => {
		if (!N) {
			P(e);
			return;
		}
		let t = e < N ? {
			start: e,
			end: N
		} : {
			start: N,
			end: e
		};
		P(""), I(null), ae(t), re(null);
	}, se = ur(A.start) && ur(A.end), ce = se ? `${_r(A.start, _)} – ${_r(A.end, _)}` : "";
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(Re, {
		label: e,
		name: t,
		value: ce,
		placeholder: l,
		error: !!v,
		helperText: v ?? b,
		required: S,
		disabled: C,
		fullWidth: w,
		size: "small",
		onClick: z,
		slotProps: {
			htmlInput: {
				readOnly: !0,
				style: { cursor: C ? "default" : "pointer" }
			},
			input: { endAdornment: /* @__PURE__ */ s(Le, {
				position: "end",
				children: [h && se && !C ? /* @__PURE__ */ o(G, {
					size: "small",
					"aria-label": "Clear date range",
					onClick: (e) => {
						e.stopPropagation(), ae(gi);
					},
					edge: "end",
					sx: { mr: .25 },
					children: /* @__PURE__ */ o(ut, { fontSize: "small" })
				}) : null, /* @__PURE__ */ o(G, {
					size: "small",
					"aria-label": "Open date range calendar",
					disabled: C,
					onClick: (e) => {
						e.stopPropagation(), z(e);
					},
					edge: "end",
					children: /* @__PURE__ */ o(jt, { sx: { fontSize: 18 } })
				})]
			}) }
		}
	}), /* @__PURE__ */ o(Je, {
		open: !!ne,
		anchorEl: ne,
		onClose: () => {
			P(""), I(null), re(null);
		},
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "left"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "left"
		},
		slotProps: { paper: { sx: {
			p: 2,
			borderRadius: 2,
			mt: .5,
			maxWidth: "calc(100vw - 32px)"
		} } },
		children: /* @__PURE__ */ s(D, {
			sx: {
				display: "flex",
				flexDirection: {
					xs: "column",
					md: "row"
				},
				gap: 2
			},
			children: [te.length > 0 ? /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					flexDirection: {
						xs: "row",
						md: "column"
					},
					flexWrap: "wrap",
					gap: .5,
					minWidth: { md: 140 },
					pr: { md: 1.5 },
					borderRight: { md: 1 },
					borderBottom: {
						xs: 1,
						md: 0
					},
					pb: {
						xs: 1,
						md: 0
					},
					borderColor: "divider"
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						px: 1,
						py: .5,
						display: {
							xs: "none",
							md: "block"
						}
					},
					children: "Quick Ranges"
				}), te.map((e) => {
					let t = A.start === e.range.start && A.end === e.range.end;
					return /* @__PURE__ */ o(T, {
						size: "small",
						variant: t ? "contained" : "text",
						color: t ? "primary" : "inherit",
						onClick: () => {
							P(""), ae(e.range), re(null);
						},
						sx: {
							justifyContent: "flex-start",
							fontWeight: t ? 600 : 500,
							px: 1.25,
							borderRadius: 1.25
						},
						children: e.label
					}, e.label);
				})]
			}) : null, /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					flexDirection: "column",
					gap: 1.5
				},
				children: [
					/* @__PURE__ */ s(D, {
						sx: {
							display: "flex",
							flexDirection: {
								xs: "column",
								sm: "row"
							},
							gap: 2.5
						},
						children: [/* @__PURE__ */ o(hi, {
							year: L.year,
							month: L.month,
							weekStartsOn: m,
							locale: _,
							rangeStart: N || A.start || void 0,
							rangeEnd: N ? void 0 : A.end || void 0,
							hoverDate: N ? F ?? void 0 : void 0,
							minDate: u,
							maxDate: ee,
							showPrevArrow: !0,
							showNextArrow: g === 1,
							onPrevMonth: () => R((e) => fr(e.year, e.month, -1)),
							onNextMonth: () => R((e) => fr(e.year, e.month, 1)),
							onSelectDate: oe,
							onHoverDate: I
						}), g === 2 ? /* @__PURE__ */ o(D, {
							sx: { display: {
								xs: "none",
								sm: "block"
							} },
							children: /* @__PURE__ */ o(hi, {
								year: ie.year,
								month: ie.month,
								weekStartsOn: m,
								locale: _,
								rangeStart: N || A.start || void 0,
								rangeEnd: N ? void 0 : A.end || void 0,
								hoverDate: N ? F ?? void 0 : void 0,
								minDate: u,
								maxDate: ee,
								showPrevArrow: !1,
								showNextArrow: !0,
								onNextMonth: () => R((e) => fr(e.year, e.month, 1)),
								onSelectDate: oe,
								onHoverDate: I
							})
						}) : null]
					}),
					/* @__PURE__ */ o(qe, {}),
					/* @__PURE__ */ s(D, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: 2
						},
						children: [/* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: N ? `Start: ${_r(N, _)} — pick end date` : se ? `${_r(A.start, _)} – ${_r(A.end, _)}` : "Click a start date, then an end date"
						}), h && (se || N) ? /* @__PURE__ */ o(T, {
							size: "small",
							variant: "text",
							color: "inherit",
							onClick: () => {
								P(""), ae(gi), re(null);
							},
							children: "Clear"
						}) : null]
					})
				]
			})]
		})
	})] });
}
// src/components/Divider.tsx
var yi = {
	sm: 1.5,
	md: 3,
	lg: 5
};
function bi({ label: e, spacing: t = "md" }) {
	return /* @__PURE__ */ o(qe, {
		sx: { my: yi[t] },
		children: e ? /* @__PURE__ */ o(d, {
			variant: "caption",
			color: "text.secondary",
			children: e
		}) : null
	});
}
// src/components/DonutChart.tsx
function xi({ data: e, title: t, subtitle: n, actions: r, variant: i = "donut", size: a = 216, thickness: c = 32, padAngle: l = 2, centerLabel: u, centerValue: f, showLegend: p = !0, legendPosition: m = "right", valueFormatter: h, framed: g = !0, loading: _ = !1, emptyMessage: v = "No distribution data available.", onSegmentClick: b }) {
	let S = He(), [C, w] = x({}), T = y(() => e.map((e, t) => ({
		...e,
		key: e.id ?? `${e.label}-${t}`,
		originalIndex: t,
		safeValue: Math.max(0, e.value),
		resolvedColor: Ir(S, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [e, S]), E = y(() => T.filter((e) => !C[e.key] && e.safeValue > 0), [T, C]), O = y(() => E.reduce((e, t) => e + t.safeValue, 0), [E]), k = (e) => {
		w((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, A = e.length === 0 || T.every((e) => e.safeValue <= 0), j = Math.max(40, a / 2 - 10), M = i === "pie" ? 0 : Math.max(24, j - c), ee = u ?? "Total", te = f === void 0 ? Rr(O, h) : f;
	return /* @__PURE__ */ o(jr, {
		title: t,
		subtitle: n,
		actions: r,
		framed: g,
		loading: _,
		isEmpty: A,
		emptyMessage: v,
		height: a,
		children: /* @__PURE__ */ s(D, {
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
			children: [/* @__PURE__ */ s(D, {
				sx: {
					position: "relative",
					width: a,
					height: a,
					flexShrink: 0
				},
				children: [/* @__PURE__ */ o(Mt, {
					width: a,
					height: a,
					hideLegend: !0,
					margin: {
						top: 4,
						right: 4,
						bottom: 4,
						left: 4
					},
					series: [{
						data: E.map((e) => ({
							id: e.key,
							value: e.safeValue,
							label: e.label,
							color: e.resolvedColor
						})),
						innerRadius: M,
						outerRadius: j,
						paddingAngle: E.length > 1 ? l : 0,
						cornerRadius: i === "donut" ? 4 : 0,
						highlightScope: {
							fade: "global",
							highlight: "item"
						},
						valueFormatter: (e) => {
							let t = O > 0 ? (e.value / O * 100).toFixed(1) : "0.0";
							return `${Rr(e.value, h)} (${t}%)`;
						}
					}],
					onItemClick: b ? (t, n) => {
						let r = E[n.dataIndex];
						r && b(e[r.originalIndex], r.originalIndex);
					} : void 0
				}), i === "donut" ? /* @__PURE__ */ s(D, {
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
					children: [/* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							fontWeight: 500,
							maxWidth: M * 1.5,
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: ee
					}), /* @__PURE__ */ o(d, {
						variant: "h5",
						sx: {
							fontWeight: 700,
							fontVariantNumeric: "tabular-nums",
							lineHeight: 1.2
						},
						children: te
					})]
				}) : null]
			}), p ? /* @__PURE__ */ o(D, {
				sx: {
					flex: 1,
					width: m === "right" ? "100%" : "auto",
					minWidth: 0
				},
				children: /* @__PURE__ */ o(Mr, {
					direction: m === "right" ? "column" : "row",
					align: "center",
					items: T.map((e) => {
						let t = !!C[e.key], n = !t && O > 0 ? `${(e.safeValue / O * 100).toFixed(1)}%` : "—";
						return {
							id: e.key,
							label: e.label,
							color: e.resolvedColor,
							hidden: t,
							meta: `${Rr(e.safeValue, h)} (${n})`
						};
					}),
					onToggle: T.length > 1 ? k : void 0
				})
			}) : null]
		})
	});
}
// src/components/Drawer.tsx
var Si = {
	sm: 320,
	md: 420,
	lg: 560
};
function Ci({ open: e, onClose: t, title: n, anchor: r = "right", width: i = "md", actions: c, children: l }) {
	return /* @__PURE__ */ o(Nt, {
		anchor: r,
		open: e,
		onClose: t,
		children: /* @__PURE__ */ s(D, {
			sx: {
				width: {
					xs: "100vw",
					sm: Si[i]
				},
				height: "100%",
				display: "flex",
				flexDirection: "column"
			},
			children: [
				/* @__PURE__ */ s(D, {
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
					}), /* @__PURE__ */ o(G, {
						"aria-label": "Close drawer",
						onClick: t,
						size: "small",
						children: /* @__PURE__ */ o(Bn, {})
					})]
				}),
				/* @__PURE__ */ o(qe, {}),
				/* @__PURE__ */ o(D, {
					sx: {
						p: 2.5,
						flex: 1,
						overflowY: "auto"
					},
					children: l
				}),
				c ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(qe, {}), /* @__PURE__ */ o(D, {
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
function wi({ trigger: e, items: t }) {
	let [n, r] = x(null);
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(D, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => r(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(Ct, {
		anchorEl: n,
		open: !!n,
		onClose: () => r(null),
		children: t.map((e, t) => /* @__PURE__ */ o(wt, {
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
var Ti = class extends f {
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
			return /* @__PURE__ */ o(oi, {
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
function Ei({ label: e = "Upload files", accept: t, multiple: n = !1, helperText: r, error: i, disabled: a = !1, onFilesChange: c }) {
	let l = b(null), [u, f] = x([]);
	function p(e) {
		if (!e) return;
		let t = Array.from(e);
		f(t), c?.(t);
	}
	return /* @__PURE__ */ s(D, {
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
			/* @__PURE__ */ s(D, {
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
					/* @__PURE__ */ o(Un, {}),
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
			u.length > 0 ? /* @__PURE__ */ o(D, {
				sx: {
					display: "flex",
					flexWrap: "wrap",
					gap: .75
				},
				children: u.map((e, t) => /* @__PURE__ */ o(Z, {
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
function Di({ options: e, value: t, defaultValue: n = [], multiple: r = !0, onChange: i }) {
	let [a, s] = x(n), c = t === void 0 ? a : t;
	function l(e) {
		let n = c.includes(e), a;
		a = r ? n ? c.filter((t) => t !== e) : [...c, e] : n ? [] : [e], t === void 0 && s(a), i?.(a);
	}
	return /* @__PURE__ */ o(D, {
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1
		},
		children: e.map((e) => {
			let t = c.includes(e.value);
			return /* @__PURE__ */ o(Z, {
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
function Oi({ brand: e, description: t, columns: n = [], copyright: r, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(D, {
		component: "footer",
		sx: {
			bgcolor: "background.paper",
			borderTop: 1,
			borderColor: "divider",
			py: 5
		},
		children: /* @__PURE__ */ s(bt, {
			maxWidth: !i && "lg",
			children: [/* @__PURE__ */ s(D, {
				sx: {
					display: "grid",
					gap: 4,
					gridTemplateColumns: {
						xs: "1fr",
						md: n.length > 0 ? "1.4fr repeat(auto-fit, minmax(140px, 1fr))" : "1fr"
					}
				},
				children: [e || t ? /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [e ? /* @__PURE__ */ o(D, {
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
				}) : null, n.map((e) => /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1
					},
					children: [/* @__PURE__ */ o(d, {
						variant: "subtitle2",
						sx: { fontWeight: 600 },
						children: e.title
					}), e.links.map((e) => /* @__PURE__ */ o(ot, {
						href: e.href,
						underline: "hover",
						color: "text.secondary",
						sx: { fontSize: "0.875rem" },
						children: e.label
					}, e.href + e.label))]
				}, e.title))]
			}), r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(qe, { sx: { my: 3 } }), /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: r
			})] }) : null]
		})
	});
}
// src/components/Text.tsx
var ki = {
	default: "text.primary",
	muted: "text.secondary",
	primary: "primary.main",
	secondary: "secondary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function Ai({ children: e, variant: t = "body", tone: i = "default", align: a = "left", truncate: s = !1, as: c }) {
	let l = n[t], u = c ?? l.defaultElement;
	return /* @__PURE__ */ o(d, {
		component: u,
		align: a,
		noWrap: s,
		sx: (e) => {
			let n = e.tokens?.textVariants[t] ?? l, a = e.tokens?.typography.fontFamily.mono ?? r.fontFamily.mono;
			return {
				margin: 0,
				color: ki[i],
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
function ji({ children: e, variant: t = "h2", tone: n = "default", align: r = "left", as: i }) {
	return /* @__PURE__ */ o(Ai, {
		variant: t,
		tone: n,
		align: r,
		as: i,
		children: e
	});
}
// src/components/Surface.tsx
var Mi = {
	none: 0,
	sm: 2,
	md: 3,
	lg: 4
};
function Ni({ children: e, variant: t = "outlined", padding: n = "md", radius: r = "md" }) {
	return /* @__PURE__ */ o(K, {
		variant: t === "outlined" ? "outlined" : "elevation",
		elevation: t === "elevated" ? 2 : 0,
		sx: (e) => {
			let a = e.tokens?.spacing.radii ?? i.spacing.radii;
			if (e.surfaceStyle === "neumorphic" && e.neumorphic) return {
				p: Mi[n],
				borderRadius: `${Math.max(12, a[r])}px`,
				border: `1px solid ${e.neumorphic.border}`,
				boxShadow: t === "flat" ? e.neumorphic.insetSm : t === "elevated" ? e.neumorphic.raisedLg : e.neumorphic.raisedMd
			};
			let o = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			if (o) {
				let i = e.surfaceStyle === "liquid-glass";
				return {
					p: Mi[n],
					borderRadius: `${Math.max(i ? 18 : 12, a[r])}px`,
					border: `1px solid ${o.border}`,
					backgroundColor: t === "flat" ? o.surfaceSubtle : t === "elevated" ? o.surfaceElevated : o.surface,
					backgroundImage: i && t !== "flat" ? t === "elevated" ? e.liquidGlass?.sheenElevated : e.liquidGlass?.sheen : void 0,
					backdropFilter: o.blur,
					WebkitBackdropFilter: o.blur,
					boxShadow: t === "flat" ? "none" : t === "elevated" ? o.shadowLg : o.shadowMd
				};
			}
			if (e.surfaceStyle === "clay" && e.clay) return {
				p: Mi[n],
				borderRadius: `${Math.max(20, a[r])}px`,
				border: `1px solid ${e.clay.border}`,
				backgroundColor: t === "flat" ? e.clay.surfaceSoft : e.clay.surface,
				boxShadow: t === "flat" ? e.clay.clayPressed : t === "elevated" ? e.clay.clayLg : e.clay.clayMd
			};
			let s = e.tokens?.spacing.shadows ?? i.spacing.shadows;
			return {
				p: Mi[n],
				borderRadius: `${a[r]}px`,
				boxShadow: t === "elevated" ? s.md : "none"
			};
		},
		children: e
	});
}
// src/components/FormSection.tsx
function Pi({ title: e, description: t, children: n, actions: r }) {
	return /* @__PURE__ */ o(Ni, {
		variant: "outlined",
		padding: "lg",
		children: /* @__PURE__ */ s(ei, {
			gap: "md",
			children: [
				e || t ? /* @__PURE__ */ s(ei, {
					gap: "xs",
					children: [e ? /* @__PURE__ */ o(ji, {
						variant: "h4",
						children: e
					}) : null, t ? /* @__PURE__ */ o(Ai, {
						variant: "body-sm",
						tone: "muted",
						children: t
					}) : null]
				}) : null,
				/* @__PURE__ */ o(ei, {
					gap: "md",
					children: n
				}),
				r ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(qe, {}), /* @__PURE__ */ o(D, {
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
var Fi = {
	sm: 1.5,
	md: 2.5,
	lg: 4
};
function Ii({ children: e, columns: t = 3, gap: n = "md" }) {
	return /* @__PURE__ */ o(D, {
		sx: {
			display: "grid",
			gap: Fi[n],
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
function Li({ xLabels: e, yLabels: t, data: n, title: r, subtitle: i, actions: a, tone: c = "primary", color: l, showValues: u = !1, showLegend: f = !0, cellHeight: p = 30, cellGap: m = 4, cellRadius: h = 6, valueFormatter: g, framed: _ = !0, loading: v = !1, emptyMessage: S = "No heatmap data available.", onCellClick: C }) {
	let w = He(), T = b(null), E = zr(T, 560), [O, k] = x(null), A = Ir(w, {
		tone: c,
		color: l
	}), j = w.palette.mode === "dark" ? J(w.palette.common.white, .05) : J(w.palette.common.black, .04), { cellMap: M, minVal: ee, maxVal: te } = y(() => {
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
	]), ne = e.length === 0 || t.length === 0 || n.length === 0, re = Math.max(60, E - 60), N = Math.max(1, e.length), P = Math.max(1, t.length), F = Math.max(8, (re - m * (N - 1)) / N), I = 8 + P * p + Math.max(0, P - 1) * m + 26, L = te - ee, R = (e) => L <= 0 ? e > 0 ? .75 : .1 : .14 + (e - ee) / L * .84, ie = Math.max(2, Math.floor(re / 44)), ae = Math.max(1, Math.ceil(N / ie));
	return /* @__PURE__ */ s(jr, {
		title: r,
		subtitle: i,
		actions: a,
		framed: _,
		loading: v,
		isEmpty: ne,
		emptyMessage: S,
		height: I,
		children: [/* @__PURE__ */ s(D, {
			ref: T,
			sx: {
				position: "relative",
				width: "100%",
				userSelect: "none"
			},
			children: [/* @__PURE__ */ s("svg", {
				width: E,
				height: I,
				viewBox: `0 0 ${E} ${I}`,
				role: "img",
				"aria-label": r ?? "Heatmap chart",
				style: {
					display: "block",
					overflow: "visible"
				},
				onMouseLeave: () => k(null),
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
						let a = 60 + i * (F + m), c = M.get(`${i}:${n}`), l = c?.value, d = l === void 0 ? 0 : R(l), f = O?.xIdx === i && O?.yIdx === n;
						return /* @__PURE__ */ s("g", {
							onMouseEnter: () => {
								l !== void 0 && k({
									xIdx: i,
									yIdx: n,
									value: l,
									label: c?.label,
									x: a + F / 2,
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
								width: F,
								height: p,
								rx: Math.min(h, F / 2, p / 2),
								fill: l === void 0 ? j : A,
								fillOpacity: l === void 0 ? 1 : d,
								stroke: f ? w.palette.text.primary : "transparent",
								strokeWidth: f ? 1.5 : 0,
								style: {
									cursor: l !== void 0 && C ? "pointer" : "default",
									transition: "stroke 120ms ease"
								}
							}), u && l !== void 0 && F >= 24 ? /* @__PURE__ */ o("text", {
								x: a + F / 2,
								y: r + p / 2 + 4,
								textAnchor: "middle",
								fontSize: 10,
								fontWeight: 600,
								fill: d > .55 ? w.palette.getContrastText(A) : w.palette.text.primary,
								style: {
									pointerEvents: "none",
									fontVariantNumeric: "tabular-nums"
								},
								children: Lr(l, g)
							}) : null]
						}, `${i}-${n}`);
					})] }, `${t}-${n}`);
				}), e.map((e, t) => t % ae === 0 ? /* @__PURE__ */ o("text", {
					x: 60 + t * (F + m) + F / 2,
					y: I - 6,
					textAnchor: "middle",
					fill: w.palette.text.secondary,
					fontSize: 11,
					children: e.length > 8 ? `${e.slice(0, 7)}…` : e
				}, `${e}-${t}`) : null)]
			}), O ? /* @__PURE__ */ o(Nr, {
				title: `${t[O.yIdx]} • ${e[O.xIdx]}`,
				rows: [{
					label: O.label ?? "Value",
					value: Rr(O.value, g),
					color: A
				}],
				x: O.x,
				y: O.y,
				containerWidth: E
			}) : null]
		}), f ? /* @__PURE__ */ s(D, {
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
					children: Lr(ee, g)
				}),
				/* @__PURE__ */ o(D, {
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
					].map((e, t) => /* @__PURE__ */ o(D, { sx: {
						width: 14,
						height: 10,
						borderRadius: .75,
						bgcolor: J(A, e)
					} }, t))
				}),
				/* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: Lr(te, g)
				})
			]
		}) : null]
	});
}
// src/components/IconButton.tsx
var Ri = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function zi({ label: e, icon: t, variant: n = "ghost", size: r = "md", disabled: i = !1, onClick: a }) {
	return /* @__PURE__ */ o(G, {
		"aria-label": e,
		size: Ri[r],
		disabled: i,
		onClick: a,
		sx: (e) => ({
			borderRadius: 2,
			...n === "outlined" ? e.surfaceStyle === "neumorphic" && e.neumorphic ? {
				bgcolor: e.neumorphic.surface,
				border: `1px solid ${e.neumorphic.border}`,
				boxShadow: e.neumorphic.raisedSm
			} : e.surfaceStyle === "clay" && e.clay ? {
				bgcolor: e.clay.surface,
				border: `1px solid ${e.clay.border}`,
				boxShadow: e.clay.claySm,
				borderRadius: 999
			} : e.surfaceStyle === "glass" && e.glass || e.surfaceStyle === "liquid-glass" && e.liquidGlass ? (() => {
				let t = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.glass;
				return {
					bgcolor: t.surfaceSubtle,
					backgroundImage: e.surfaceStyle === "liquid-glass" ? e.liquidGlass?.sheen : void 0,
					backdropFilter: t.blur,
					WebkitBackdropFilter: t.blur,
					border: `1px solid ${t.border}`,
					boxShadow: t.shadowSm
				};
			})() : {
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
		}),
		children: t
	});
}
// src/components/Image.tsx
var Bi = {
	none: "0px",
	sm: "6px",
	md: "10px",
	lg: "16px",
	circle: "9999px"
};
function Vi({ src: e, alt: t, aspectRatio: n = "auto", fit: r = "cover", radius: i = "md", caption: a }) {
	return /* @__PURE__ */ s(D, {
		component: "figure",
		sx: {
			m: 0,
			width: "100%"
		},
		children: [/* @__PURE__ */ o(D, {
			component: "img",
			src: e,
			alt: t,
			sx: {
				display: "block",
				width: "100%",
				aspectRatio: n === "auto" ? void 0 : n,
				objectFit: r,
				borderRadius: Bi[i]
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
// src/components/imageCropStyles.ts
var Hi = Pt`
  0% {
    background-position: 0 0, 0 100%, 0 0, 100% 0;
  }
  100% {
    background-position: 20px 0, -20px 100%, 0 -20px, 100% 20px;
  }
`, Ui = (e) => ({
	"--rc-drag-handle-size": "12px",
	"--rc-drag-handle-mobile-size": "22px",
	"--rc-drag-handle-bg-colour": "rgba(15, 23, 42, 0.55)",
	"--rc-drag-bar-size": "6px",
	"--rc-border-color": "rgba(255, 255, 255, 0.85)",
	"--rc-focus-color": e.palette.primary.main,
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	maxHeight: "55vh",
	overflow: "hidden",
	borderRadius: 2,
	bgcolor: "rgba(0, 0, 0, 0.82)",
	p: 1,
	"& .ReactCrop": {
		position: "relative",
		display: "inline-block",
		cursor: "crosshair",
		maxWidth: "100%",
		maxHeight: "52vh"
	},
	"& .ReactCrop *, & .ReactCrop :before, & .ReactCrop :after": { boxSizing: "border-box" },
	"& .ReactCrop--disabled, & .ReactCrop--locked": { cursor: "inherit" },
	"& .ReactCrop__child-wrapper": {
		maxHeight: "inherit",
		overflow: "hidden"
	},
	"& .ReactCrop__child-wrapper > img": {
		display: "block",
		maxWidth: "100%",
		maxHeight: "52vh",
		objectFit: "contain"
	},
	"& .ReactCrop:not(.ReactCrop--disabled) .ReactCrop__child-wrapper > img, & .ReactCrop:not(.ReactCrop--disabled) .ReactCrop__crop-selection": { touchAction: "none" },
	"& .ReactCrop__crop-mask": {
		position: "absolute",
		inset: 0,
		width: "calc(100% + 0.5px)",
		height: "calc(100% + 0.5px)",
		pointerEvents: "none"
	},
	"& .ReactCrop__crop-selection": {
		position: "absolute",
		top: 0,
		left: 0,
		transform: "translate(0, 0)",
		cursor: "move",
		color: "#fff",
		backgroundImage: "linear-gradient(90deg, #fff 50%, #444 50%), linear-gradient(90deg, #fff 50%, #444 50%), linear-gradient(#fff 50%, #444 50%), linear-gradient(#fff 50%, #444 50%)",
		backgroundPosition: "0 0, 0 100%, 0 0, 100% 0",
		backgroundRepeat: "repeat-x, repeat-x, repeat-y, repeat-y",
		backgroundSize: "10px 1px, 10px 1px, 1px 10px, 1px 10px",
		animation: `1s linear infinite ${Hi}`
	},
	"& .ReactCrop--disabled .ReactCrop__crop-selection": { cursor: "inherit" },
	"& .ReactCrop--circular-crop .ReactCrop__crop-selection": { borderRadius: "50%" },
	"& .ReactCrop--circular-crop .ReactCrop__crop-selection:after": {
		content: "\"\"",
		position: "absolute",
		inset: "-1px",
		border: "1px solid var(--rc-border-color)",
		opacity: .35,
		pointerEvents: "none"
	},
	"& .ReactCrop__crop-selection:focus": {
		outline: "2px solid var(--rc-focus-color)",
		outlineOffset: "-1px"
	},
	"& .ReactCrop--invisible-crop .ReactCrop__crop-mask, & .ReactCrop--invisible-crop .ReactCrop__crop-selection": { display: "none" },
	"& .ReactCrop__rule-of-thirds-vt:before, & .ReactCrop__rule-of-thirds-vt:after, & .ReactCrop__rule-of-thirds-hz:before, & .ReactCrop__rule-of-thirds-hz:after": {
		content: "\"\"",
		display: "block",
		position: "absolute",
		backgroundColor: "rgba(255, 255, 255, 0.4)"
	},
	"& .ReactCrop__rule-of-thirds-vt:before, & .ReactCrop__rule-of-thirds-vt:after": {
		width: "1px",
		height: "100%"
	},
	"& .ReactCrop__rule-of-thirds-vt:before": { left: "33.3333%" },
	"& .ReactCrop__rule-of-thirds-vt:after": { left: "66.6667%" },
	"& .ReactCrop__rule-of-thirds-hz:before, & .ReactCrop__rule-of-thirds-hz:after": {
		width: "100%",
		height: "1px"
	},
	"& .ReactCrop__rule-of-thirds-hz:before": { top: "33.3333%" },
	"& .ReactCrop__rule-of-thirds-hz:after": { top: "66.6667%" },
	"& .ReactCrop__drag-handle": {
		position: "absolute",
		width: "var(--rc-drag-handle-size)",
		height: "var(--rc-drag-handle-size)",
		backgroundColor: "var(--rc-drag-handle-bg-colour)",
		border: "1.5px solid var(--rc-border-color)",
		borderRadius: "2px"
	},
	"& .ReactCrop__drag-handle:focus": { background: "var(--rc-focus-color)" },
	"& .ReactCrop .ord-nw": {
		cursor: "nw-resize",
		top: 0,
		left: 0,
		transform: "translate(-50%, -50%)"
	},
	"& .ReactCrop .ord-n": {
		cursor: "n-resize",
		top: 0,
		left: "50%",
		transform: "translate(-50%, -50%)"
	},
	"& .ReactCrop .ord-ne": {
		cursor: "ne-resize",
		top: 0,
		right: 0,
		transform: "translate(50%, -50%)"
	},
	"& .ReactCrop .ord-e": {
		cursor: "e-resize",
		top: "50%",
		right: 0,
		transform: "translate(50%, -50%)"
	},
	"& .ReactCrop .ord-se": {
		cursor: "se-resize",
		bottom: 0,
		right: 0,
		transform: "translate(50%, 50%)"
	},
	"& .ReactCrop .ord-s": {
		cursor: "s-resize",
		bottom: 0,
		left: "50%",
		transform: "translate(-50%, 50%)"
	},
	"& .ReactCrop .ord-sw": {
		cursor: "sw-resize",
		bottom: 0,
		left: 0,
		transform: "translate(-50%, 50%)"
	},
	"& .ReactCrop .ord-w": {
		cursor: "w-resize",
		top: "50%",
		left: 0,
		transform: "translate(-50%, -50%)"
	},
	"& .ReactCrop__drag-bar": { position: "absolute" },
	"& .ReactCrop__drag-bar.ord-n": {
		width: "100%",
		height: "var(--rc-drag-bar-size)",
		top: 0,
		left: 0,
		transform: "translateY(-50%)"
	},
	"& .ReactCrop__drag-bar.ord-e": {
		width: "var(--rc-drag-bar-size)",
		height: "100%",
		top: 0,
		right: 0,
		transform: "translate(50%)"
	},
	"& .ReactCrop__drag-bar.ord-s": {
		width: "100%",
		height: "var(--rc-drag-bar-size)",
		bottom: 0,
		left: 0,
		transform: "translateY(50%)"
	},
	"& .ReactCrop__drag-bar.ord-w": {
		width: "var(--rc-drag-bar-size)",
		height: "100%",
		top: 0,
		left: 0,
		transform: "translate(-50%)"
	},
	"& .ReactCrop--new-crop .ReactCrop__drag-bar, & .ReactCrop--new-crop .ReactCrop__drag-handle, & .ReactCrop--fixed-aspect .ReactCrop__drag-bar, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-n, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-e, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-s, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-w": { display: "none" },
	"@media (pointer: coarse)": {
		"& .ReactCrop .ord-n, & .ReactCrop .ord-e, & .ReactCrop .ord-s, & .ReactCrop .ord-w": { display: "none" },
		"& .ReactCrop__drag-handle": {
			width: "var(--rc-drag-handle-mobile-size)",
			height: "var(--rc-drag-handle-mobile-size)"
		}
	}
}), Wi = {
	dropzoneTitle: "Click or drag an image to upload",
	dropzoneMultipleTitle: "Click or drag images to upload",
	replace: "Replace",
	preview: "Preview",
	crop: "Crop",
	remove: "Remove",
	cropDialogTitle: "Crop Image",
	applyCrop: "Apply Crop",
	applyAndNext: "Apply & Next",
	skipCrop: "Use Original",
	cancel: "Cancel",
	zoom: "Zoom",
	rotateLeft: "Rotate left 90°",
	rotateRight: "Rotate right 90°",
	reset: "Reset",
	compressOutput: "Compress",
	previous: "Previous image",
	next: "Next image",
	close: "Close"
}, Gi = [
	{
		label: "Free",
		value: void 0
	},
	{
		label: "1:1",
		value: 1
	},
	{
		label: "4:3",
		value: 4 / 3
	},
	{
		label: "16:9",
		value: 16 / 9
	}
], Ki = {
	sm: 72,
	md: 104,
	lg: 140
};
function qi(e) {
	return !e || e <= 0 ? "" : e < 1024 ? `${e} B` : e < 1048576 ? `${Math.round(e / 1024)} KB` : `${(e / 1048576).toFixed(1)} MB`;
}
function Ji(e, t, n) {
	return n ? Kt(Jt({
		unit: "%",
		width: 85
	}, n, e, t), e, t) : {
		unit: "%",
		x: 10,
		y: 10,
		width: 80,
		height: 80
	};
}
function Yi(e, t, n = !1, r) {
	return n && r ? r : e || (n ? "image/webp" : t === "image/jpeg" || t === "image/png" || t === "image/webp" ? t : "image/png");
}
function Xi(e, t) {
	let n = {
		"image/png": ".png",
		"image/jpeg": ".jpg",
		"image/webp": ".webp"
	}[t], r = e.lastIndexOf(".");
	return r <= 0 ? `${e}${n}` : `${e.slice(0, r)}${n}`;
}
function Zi(e) {
	let t = qi(e.size);
	return t ? e.compressed && e.originalSize && e.size && e.originalSize > e.size ? `${t} (-${Math.max(1, Math.round((e.originalSize - e.size) / e.originalSize * 100))}%)` : t : null;
}
function Qi(e, t, n) {
	let r = t && e.width > t ? t / e.width : 1, i = n && e.height > n ? n / e.height : 1, a = Math.min(r, i, 1);
	if (a >= 1) return e;
	let o = document.createElement("canvas");
	o.width = Math.max(1, Math.round(e.width * a)), o.height = Math.max(1, Math.round(e.height * a));
	let s = o.getContext("2d");
	return s ? (s.imageSmoothingQuality = "high", s.drawImage(e, 0, 0, o.width, o.height), o) : e;
}
function $i(e, t, n) {
	return new Promise((r) => {
		typeof e.toBlob == "function" ? e.toBlob(r, t, n) : r(null);
	});
}
async function ea(e, t) {
	let n = e, r = Math.min(1, Math.max(.1, t.quality)), i = await $i(n, t.mimeType, r);
	if (!i || !t.maxBytes || i.size <= t.maxBytes) return {
		blob: i,
		width: n.width,
		height: n.height
	};
	if (t.mimeType !== "image/png") {
		let e = [
			.72,
			.58,
			.45
		].filter((e) => e < r);
		for (let r of e) {
			let e = await $i(n, t.mimeType, r);
			if (e && (i = e, i.size <= t.maxBytes)) return {
				blob: i,
				width: n.width,
				height: n.height
			};
		}
	}
	let a = t.mimeType === "image/png" ? void 0 : .65;
	for (let e = 0; e < 3 && i.size > t.maxBytes; e += 1) {
		let e = Math.max(.45, Math.min(.85, Math.sqrt(t.maxBytes / i.size) * .92)), r = Math.max(32, Math.round(n.width * e)), o = Math.max(32, Math.round(n.height * e));
		if (r === n.width && o === n.height) break;
		let s = document.createElement("canvas");
		s.width = r, s.height = o;
		let c = s.getContext("2d");
		if (!c) break;
		c.imageSmoothingQuality = "high", c.drawImage(n, 0, 0, r, o);
		let l = await $i(s, t.mimeType, a);
		if (!l) break;
		n = s, i = l;
	}
	return {
		blob: i,
		width: n.width,
		height: n.height
	};
}
async function ta(e, t) {
	if (e.type === "image/svg+xml" || e.type === "image/gif") return {
		file: e,
		compressed: !1
	};
	let n = URL.createObjectURL(e);
	try {
		let r = await new Promise((e) => {
			let t = new Image();
			t.onload = () => e(t), t.onerror = () => e(null), t.src = n;
		});
		if (!r || !r.naturalWidth || !r.naturalHeight) return {
			file: e,
			compressed: !1
		};
		let i = document.createElement("canvas");
		i.width = r.naturalWidth, i.height = r.naturalHeight;
		let a = i.getContext("2d");
		if (!a) return {
			file: e,
			width: r.naturalWidth,
			height: r.naturalHeight,
			compressed: !1
		};
		a.drawImage(r, 0, 0);
		let o = await ea(Qi(i, t.maxWidth, t.maxHeight), {
			mimeType: t.mimeType,
			quality: t.quality,
			maxBytes: t.maxBytes
		});
		if (!o.blob || !(o.width < r.naturalWidth || o.height < r.naturalHeight) && o.blob.size >= e.size && (!t.maxBytes || e.size <= t.maxBytes)) return {
			file: e,
			width: r.naturalWidth,
			height: r.naturalHeight,
			compressed: !1
		};
		let s = e.type === t.mimeType ? e.name : Xi(e.name, t.mimeType);
		return {
			file: new File([o.blob], s, { type: t.mimeType }),
			width: o.width,
			height: o.height,
			compressed: !0
		};
	} finally {
		URL.revokeObjectURL(n);
	}
}
function na(e) {
	return new Promise((t) => {
		let n = new Image();
		n.onload = () => t({
			width: n.naturalWidth,
			height: n.naturalHeight
		}), n.onerror = () => t(null), n.src = e;
	});
}
function ra({ label: e, helperText: t, error: n, value: r, defaultValue: i = [], onChange: c, multiple: l = !1, maxFiles: u, maxSizeBytes: f, accept: p = "image/*", disabled: m = !1, cropEnabled: h = !0, autoOpenCrop: g = !0, aspect: v, aspectPresets: S = Gi, circularCrop: C = !1, ruleOfThirds: w = !0, outputMimeType: E, outputQuality: O = .92, compress: k = !0, compressionQuality: A = .8, compressedMimeType: j, maxCompressedSizeBytes: M, maxOutputWidth: ee, maxOutputHeight: te, previewSize: ne = "md", labels: re }) {
	let N = He(), P = {
		...Wi,
		...re
	}, F = b(null), I = b(null), L = b(/* @__PURE__ */ new Set()), [R, ie] = x(i), ae = r !== void 0, z = ae ? r : R, [oe, se] = x(!1), [ce, le] = x(null), [ue, de] = x([]), [fe, pe] = x(0), [me, he] = x(), [ge, _e] = x(), [ve, ye] = x(v), [be, xe] = x(1), [Se, B] = x(0), [V, Ce] = x(k), [we, H] = x(!1), [Te, U] = x(null);
	_(() => {
		ye(v);
	}, [v]), _(() => {
		Ce(k);
	}, [k]), _(() => {
		let e = L.current;
		return () => {
			e.forEach((e) => URL.revokeObjectURL(e)), e.clear();
		};
	}, []);
	let Ee = (e) => {
		let t = URL.createObjectURL(e);
		return L.current.add(t), t;
	}, De = (e) => {
		L.current.has(e) && (URL.revokeObjectURL(e), L.current.delete(e));
	}, Oe = (e) => {
		ae || ie(e), c?.(e);
	}, W = ue[0] ?? null, ke = () => {
		if (xe(1), B(0), ye(v), I.current) {
			let { width: e, height: t } = I.current, n = Ji(e, t, v);
			he(n);
		}
	}, Ae = (e) => {
		e.length !== 0 && (xe(1), B(0), ye(v), Ce(k), he(void 0), _e(void 0), pe(e.length), de(e));
	}, je = () => {
		de((e) => {
			let [, ...t] = e;
			return t.length === 0 && pe(0), t;
		}), xe(1), B(0), he(void 0), _e(void 0);
	}, Me = async (e) => {
		if (!e || e.length === 0 || m) return;
		le(null);
		let t = Array.from(e), n = [];
		for (let e of t) p === "image/*" && e.type && !e.type.startsWith("image/") ? le(`"${e.name}" is not a supported image file.`) : f && e.size > f ? le(`"${e.name}" exceeds maximum size of ${qi(f)}.`) : n.push(e);
		if (n.length === 0) return;
		let r = l ? u === void 0 ? n : n.slice(0, Math.max(0, u - z.length)) : [n[0]];
		if (l && u !== void 0 && r.length === 0) {
			le(`Maximum of ${u} images reached.`);
			return;
		}
		if (h && g) {
			let e = r.map((e, t) => ({
				id: `${Date.now()}-${t}-${Math.random().toString(36).slice(2, 7)}`,
				url: Ee(e),
				name: e.name,
				mimeType: e.type,
				size: e.size,
				replacingExisting: !1
			}));
			Ae(e);
			return;
		}
		let i = await Promise.all(r.map(async (e, t) => {
			let n = `${Date.now()}-${t}-${Math.random().toString(36).slice(2, 7)}`;
			if (k) {
				let t = await ta(e, {
					mimeType: Yi(E, e.type, !0, j),
					quality: A,
					maxWidth: ee,
					maxHeight: te,
					maxBytes: M
				}), r = Ee(t.file), i = t.width && t.height ? {
					width: t.width,
					height: t.height
				} : await na(r);
				return {
					id: n,
					url: r,
					file: t.file,
					name: t.file.name,
					size: t.file.size,
					originalSize: e.size,
					compressed: t.compressed,
					width: i?.width,
					height: i?.height
				};
			}
			let r = Ee(e), i = await na(r);
			return {
				id: n,
				url: r,
				file: e,
				name: e.name,
				size: e.size,
				originalSize: e.size,
				compressed: !1,
				width: i?.width,
				height: i?.height
			};
		}));
		l ? Oe([...z, ...i]) : (z.forEach((e) => De(e.url)), Oe(i));
	}, Ne = async () => {
		if (!W || !I.current) return;
		let e = I.current, t = ge && ge.width > 0 && ge.height > 0 ? ge : {
			unit: "px",
			x: 0,
			y: 0,
			width: e.width,
			height: e.height
		};
		H(!0);
		try {
			let n = document.createElement("canvas");
			await qt(e, n, t, be, Se);
			let r = Qi(n, ee, te), i = Yi(E, W.mimeType, V, j), a = await ea(r, {
				mimeType: i,
				quality: V ? A : O,
				maxBytes: V ? M : void 0
			});
			if (!a.blob) throw Error("Could not export cropped image.");
			let o = W.mimeType === i ? W.name : Xi(W.name, i), s = new File([a.blob], o, { type: i }), c = Ee(s), u = {
				id: W.id,
				url: c,
				file: s,
				name: s.name,
				size: s.size,
				originalSize: W.size,
				compressed: V,
				width: a.width,
				height: a.height
			};
			if (W.replacingExisting) {
				let e = z.map((e) => e.id === W.id ? (De(e.url), u) : e);
				Oe(e);
			} else De(W.url), l ? Oe([...z, u]) : (z.forEach((e) => De(e.url)), Oe([u]));
			je();
		} catch {
			le("Unable to crop this image (it may be blocked by cross-origin restrictions)."), je();
		} finally {
			H(!1);
		}
	}, Pe = async () => {
		if (W) {
			if (!W.replacingExisting) {
				let e = await na(W.url), t;
				try {
					let e = await (await fetch(W.url)).blob();
					t = new File([e], W.name, { type: e.type || W.mimeType || "image/png" });
				} catch {
					t = void 0;
				}
				let n = {
					id: W.id,
					url: W.url,
					file: t,
					name: W.name,
					size: W.size,
					width: e?.width,
					height: e?.height
				};
				l ? Oe([...z, n]) : (z.forEach((e) => De(e.url)), Oe([n]));
			}
			je();
		}
	}, Fe = () => {
		ue.forEach((e) => {
			e.replacingExisting || De(e.url);
		}), de([]), pe(0);
	}, Ie = (e) => {
		let t = z.find((t) => t.id === e);
		t && De(t.url), Oe(z.filter((t) => t.id !== e)), Te !== null && U(null);
	}, Le = (e) => {
		Ae([{
			id: e.id,
			url: e.url,
			name: e.name,
			mimeType: e.file?.type ?? "image/png",
			size: e.size,
			replacingExisting: !0
		}]);
	}, Re = (e) => {
		e.preventDefault(), se(!1), m || Me(e.dataTransfer.files);
	}, q = y(() => v === void 0 ? S : [], [v, S]), ze = !m && (!l || u === void 0 || z.length < u), Be = n ?? ce, Ve = Ki[ne], Ge = l ? void 0 : z[0], Ke = Te !== null && z[Te] ? z[Te] : null, qe = fe > 1 ? fe - ue.length + 1 : 0;
	return /* @__PURE__ */ s(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1.25
		},
		children: [
			e ? /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1
				},
				children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 500 },
					children: e
				}), l && u !== void 0 ? /* @__PURE__ */ s(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { fontVariantNumeric: "tabular-nums" },
					children: [
						z.length,
						" / ",
						u
					]
				}) : null]
			}) : null,
			/* @__PURE__ */ o("input", {
				ref: F,
				type: "file",
				hidden: !0,
				accept: p,
				multiple: l,
				disabled: m,
				onChange: (e) => {
					Me(e.target.files), e.target.value = "";
				}
			}),
			!l && Ge ? /* @__PURE__ */ s(K, {
				variant: "outlined",
				sx: {
					p: 1.5,
					borderRadius: 2,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 2,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1.75,
						minWidth: 0
					},
					children: [/* @__PURE__ */ o(D, {
						component: "img",
						src: Ge.url,
						alt: Ge.name,
						onClick: () => U(0),
						sx: {
							width: Ve,
							height: Ve,
							objectFit: "cover",
							borderRadius: C ? "50%" : 1.5,
							border: 1,
							borderColor: "divider",
							cursor: "pointer",
							flexShrink: 0
						}
					}), /* @__PURE__ */ s(D, {
						sx: { minWidth: 0 },
						children: [/* @__PURE__ */ o(d, {
							variant: "body2",
							sx: {
								fontWeight: 600,
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap"
							},
							children: Ge.name
						}), /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: [Ge.width && Ge.height ? `${Ge.width} × ${Ge.height}` : null, Zi(Ge)].filter(Boolean).join(" · ") || "Ready"
						})]
					})]
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: .75
					},
					children: [
						/* @__PURE__ */ o(X, {
							title: P.preview,
							children: /* @__PURE__ */ o(G, {
								size: "small",
								"aria-label": P.preview,
								onClick: () => U(0),
								children: /* @__PURE__ */ o(Vt, { fontSize: "small" })
							})
						}),
						h ? /* @__PURE__ */ o(X, {
							title: P.crop,
							children: /* @__PURE__ */ o(G, {
								size: "small",
								"aria-label": P.crop,
								disabled: m,
								onClick: () => Le(Ge),
								children: /* @__PURE__ */ o(It, { fontSize: "small" })
							})
						}) : null,
						/* @__PURE__ */ o(T, {
							size: "small",
							variant: "outlined",
							disabled: m,
							onClick: () => F.current?.click(),
							children: P.replace
						}),
						/* @__PURE__ */ o(X, {
							title: P.remove,
							children: /* @__PURE__ */ o(G, {
								size: "small",
								color: "error",
								"aria-label": P.remove,
								disabled: m,
								onClick: () => Ie(Ge.id),
								children: /* @__PURE__ */ o(Lt, { fontSize: "small" })
							})
						})
					]
				})]
			}) : null,
			(l || !Ge) && ze ? /* @__PURE__ */ s(D, {
				role: "button",
				tabIndex: m ? -1 : 0,
				onClick: () => !m && F.current?.click(),
				onKeyDown: (e) => {
					m || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), F.current?.click());
				},
				onDragOver: (e) => {
					e.preventDefault(), m || se(!0);
				},
				onDragLeave: () => se(!1),
				onDrop: Re,
				sx: {
					border: "1.5px dashed",
					borderColor: Be ? "error.main" : oe ? "primary.main" : "divider",
					borderRadius: 2,
					p: 2.5,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					textAlign: "center",
					gap: .75,
					cursor: m ? "not-allowed" : "pointer",
					opacity: m ? .6 : 1,
					bgcolor: oe ? J(N.palette.primary.main, .06) : "background.paper",
					transition: "border-color 150ms ease, background-color 150ms ease",
					"&:hover": m ? void 0 : { borderColor: "primary.main" }
				},
				children: [
					/* @__PURE__ */ o(Ft, { sx: {
						color: "primary.main",
						fontSize: 28
					} }),
					/* @__PURE__ */ o(d, {
						variant: "body2",
						sx: { fontWeight: 600 },
						children: l ? P.dropzoneMultipleTitle : P.dropzoneTitle
					}),
					t ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: t
					}) : null
				]
			}) : null,
			l && z.length > 0 ? /* @__PURE__ */ o(D, {
				sx: {
					display: "grid",
					gridTemplateColumns: `repeat(auto-fill, minmax(${Math.max(120, Ve + 24)}px, 1fr))`,
					gap: 1.5
				},
				children: z.map((e, t) => /* @__PURE__ */ s(K, {
					variant: "outlined",
					sx: {
						borderRadius: 2,
						overflow: "hidden",
						display: "flex",
						flexDirection: "column"
					},
					children: [/* @__PURE__ */ o(D, {
						sx: {
							position: "relative",
							height: Ve + 16,
							bgcolor: J(N.palette.common.black, .04),
							cursor: "pointer"
						},
						onClick: () => U(t),
						children: /* @__PURE__ */ o(D, {
							component: "img",
							src: e.url,
							alt: e.name,
							sx: {
								width: "100%",
								height: "100%",
								objectFit: "cover",
								display: "block"
							}
						})
					}), /* @__PURE__ */ s(D, {
						sx: {
							px: 1,
							py: .75,
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: .5
						},
						children: [/* @__PURE__ */ s(D, {
							sx: { minWidth: 0 },
							children: [/* @__PURE__ */ o(d, {
								variant: "caption",
								sx: {
									display: "block",
									fontWeight: 600,
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap"
								},
								children: e.name
							}), e.width || e.size ? /* @__PURE__ */ o(d, {
								variant: "caption",
								color: "text.secondary",
								sx: {
									fontSize: "0.68rem",
									display: "block"
								},
								children: [e.width && e.height ? `${e.width}×${e.height}` : null, Zi(e)].filter(Boolean).join(" · ")
							}) : null]
						}), /* @__PURE__ */ s(D, {
							sx: {
								display: "inline-flex",
								flexShrink: 0
							},
							children: [
								/* @__PURE__ */ o(X, {
									title: P.preview,
									children: /* @__PURE__ */ o(G, {
										size: "small",
										"aria-label": `${P.preview} ${e.name}`,
										onClick: () => U(t),
										children: /* @__PURE__ */ o(Vt, { sx: { fontSize: 16 } })
									})
								}),
								h ? /* @__PURE__ */ o(X, {
									title: P.crop,
									children: /* @__PURE__ */ o(G, {
										size: "small",
										"aria-label": `${P.crop} ${e.name}`,
										disabled: m,
										onClick: () => Le(e),
										children: /* @__PURE__ */ o(It, { sx: { fontSize: 16 } })
									})
								}) : null,
								/* @__PURE__ */ o(X, {
									title: P.remove,
									children: /* @__PURE__ */ o(G, {
										size: "small",
										color: "error",
										"aria-label": `${P.remove} ${e.name}`,
										disabled: m,
										onClick: () => Ie(e.id),
										children: /* @__PURE__ */ o(Lt, { sx: { fontSize: 16 } })
									})
								})
							]
						})]
					})]
				}, e.id))
			}) : null,
			Be ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "error",
				children: Be
			}) : t && !ze ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				children: t
			}) : null,
			/* @__PURE__ */ s(ft, {
				open: !!W,
				onClose: Fe,
				maxWidth: "md",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ s(vt, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: 2
						},
						children: [/* @__PURE__ */ s(D, {
							sx: {
								display: "flex",
								alignItems: "center",
								gap: 1
							},
							children: [/* @__PURE__ */ o(d, {
								variant: "h6",
								component: "span",
								sx: { fontWeight: 600 },
								children: P.cropDialogTitle
							}), qe > 0 ? /* @__PURE__ */ o(Z, {
								size: "small",
								label: `${qe} of ${fe}`
							}) : null]
						}), /* @__PURE__ */ o(G, {
							size: "small",
							"aria-label": P.close,
							onClick: Fe,
							children: /* @__PURE__ */ o(ut, { fontSize: "small" })
						})]
					}),
					/* @__PURE__ */ o(_t, {
						sx: {
							display: "flex",
							flexDirection: "column",
							gap: 2
						},
						children: W ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(D, {
							sx: Ui,
							children: /* @__PURE__ */ o(Gt, {
								crop: me,
								onChange: (e, t) => he(t),
								onComplete: (e) => _e(e),
								aspect: ve,
								circularCrop: C,
								ruleOfThirds: w,
								minWidth: 24,
								minHeight: 24,
								children: /* @__PURE__ */ o("img", {
									ref: I,
									src: W.url,
									alt: W.name,
									crossOrigin: "anonymous",
									style: {
										transform: `scale(${be}) rotate(${Se}deg)`,
										transition: "transform 120ms ease"
									},
									onLoad: (e) => {
										let { width: t, height: n } = e.currentTarget;
										he(Ji(t, n, ve));
									}
								})
							})
						}), /* @__PURE__ */ s(D, {
							sx: {
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								flexWrap: "wrap",
								gap: 2
							},
							children: [q.length > 0 ? /* @__PURE__ */ o(D, {
								sx: {
									display: "flex",
									alignItems: "center",
									gap: .75,
									flexWrap: "wrap"
								},
								children: q.map((e) => {
									let t = ve === e.value;
									return /* @__PURE__ */ o(Z, {
										label: e.label,
										size: "small",
										color: t ? "primary" : "default",
										variant: t ? "filled" : "outlined",
										onClick: () => {
											if (ye(e.value), I.current) {
												let { width: t, height: n } = I.current;
												he(Ji(t, n, e.value));
											}
										}
									}, e.label);
								})
							}) : /* @__PURE__ */ o("span", {}), /* @__PURE__ */ s(D, {
								sx: {
									display: "flex",
									alignItems: "center",
									gap: 1.5,
									flex: 1,
									minWidth: 200,
									maxWidth: 340
								},
								children: [
									/* @__PURE__ */ o(Ht, {
										fontSize: "small",
										color: "action"
									}),
									/* @__PURE__ */ o(Ut, {
										size: "small",
										"aria-label": P.zoom,
										value: be,
										min: 1,
										max: 3,
										step: .05,
										onChange: (e, t) => xe(Array.isArray(t) ? t[0] : t)
									}),
									/* @__PURE__ */ o(X, {
										title: P.rotateLeft,
										children: /* @__PURE__ */ o(G, {
											size: "small",
											"aria-label": P.rotateLeft,
											onClick: () => B((e) => e - 90),
											children: /* @__PURE__ */ o(zt, { fontSize: "small" })
										})
									}),
									/* @__PURE__ */ o(X, {
										title: P.rotateRight,
										children: /* @__PURE__ */ o(G, {
											size: "small",
											"aria-label": P.rotateRight,
											onClick: () => B((e) => e + 90),
											children: /* @__PURE__ */ o(Bt, { fontSize: "small" })
										})
									}),
									/* @__PURE__ */ o(X, {
										title: P.reset,
										children: /* @__PURE__ */ o(G, {
											size: "small",
											"aria-label": P.reset,
											onClick: ke,
											children: /* @__PURE__ */ o(Rt, { fontSize: "small" })
										})
									}),
									/* @__PURE__ */ o(lt, {
										control: /* @__PURE__ */ o(Wt, {
											size: "small",
											checked: V,
											onChange: (e) => Ce(e.target.checked)
										}),
										label: /* @__PURE__ */ o(d, {
											variant: "caption",
											sx: { fontWeight: 500 },
											children: P.compressOutput
										}),
										sx: {
											ml: .5,
											mr: 0
										}
									})
								]
							})]
						})] }) : null
					}),
					/* @__PURE__ */ s(gt, {
						sx: {
							px: 3,
							pb: 2.5,
							gap: 1
						},
						children: [
							/* @__PURE__ */ o(T, {
								variant: "text",
								color: "inherit",
								onClick: Fe,
								children: P.cancel
							}),
							W && !W.replacingExisting ? /* @__PURE__ */ o(T, {
								variant: "outlined",
								onClick: Pe,
								children: P.skipCrop
							}) : null,
							/* @__PURE__ */ o(T, {
								variant: "contained",
								disabled: we,
								onClick: Ne,
								children: ue.length > 1 ? P.applyAndNext : P.applyCrop
							})
						]
					})
				]
			}),
			/* @__PURE__ */ o(ft, {
				open: !!Ke,
				onClose: () => U(null),
				maxWidth: "md",
				fullWidth: !0,
				children: Ke ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s(vt, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 2
					},
					children: [/* @__PURE__ */ s(D, {
						sx: { minWidth: 0 },
						children: [/* @__PURE__ */ o(d, {
							variant: "subtitle1",
							sx: {
								fontWeight: 600,
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap"
							},
							children: Ke.name
						}), /* @__PURE__ */ o(d, {
							variant: "caption",
							color: "text.secondary",
							children: [
								Ke.width && Ke.height ? `${Ke.width} × ${Ke.height}` : null,
								Zi(Ke),
								z.length > 1 && Te !== null ? `${Te + 1} / ${z.length}` : null
							].filter(Boolean).join(" · ")
						})]
					}), /* @__PURE__ */ o(G, {
						size: "small",
						"aria-label": P.close,
						onClick: () => U(null),
						children: /* @__PURE__ */ o(ut, { fontSize: "small" })
					})]
				}), /* @__PURE__ */ s(_t, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						position: "relative",
						py: 2
					},
					children: [
						z.length > 1 && Te !== null ? /* @__PURE__ */ o(G, {
							"aria-label": P.previous,
							onClick: () => U((Te - 1 + z.length) % z.length),
							sx: { mr: 1 },
							children: /* @__PURE__ */ o(Ue, {})
						}) : null,
						/* @__PURE__ */ o(D, {
							component: "img",
							src: Ke.url,
							alt: Ke.name,
							sx: {
								maxWidth: "100%",
								maxHeight: "65vh",
								objectFit: "contain",
								borderRadius: 2
							}
						}),
						z.length > 1 && Te !== null ? /* @__PURE__ */ o(G, {
							"aria-label": P.next,
							onClick: () => U((Te + 1) % z.length),
							sx: { ml: 1 },
							children: /* @__PURE__ */ o(We, {})
						}) : null
					]
				})] }) : null
			})
		]
	});
}
// src/components/Input.tsx
function ia({ label: e, name: t, type: n = "text", placeholder: r, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(Re, {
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
function aa({ items: e, columns: t = 1, divided: n = !0 }) {
	return /* @__PURE__ */ o(K, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(D, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					sm: t === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr"
				}
			},
			children: e.map((r, i) => /* @__PURE__ */ s(D, {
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
function oa({ href: e, children: t, external: n = !1, underline: r = "hover" }) {
	return /* @__PURE__ */ o(ot, {
		href: e,
		underline: r,
		target: n ? "_blank" : void 0,
		rel: n ? "noopener noreferrer" : void 0,
		children: t
	});
}
// src/components/LineChart.tsx
function sa({ categories: e, series: t, title: n, subtitle: r, actions: i, variant: a = "line", curve: c = "smooth", stacked: l = !1, height: u = 280, showDots: d = !1, showGrid: f = !0, showLegend: p, referenceLine: m, valueFormatter: h, framed: g = !0, loading: _ = !1, emptyMessage: v = "No line chart data available.", onPointClick: b }) {
	let S = He(), [C, w] = x({}), T = y(() => t.map((e, t) => ({
		...e,
		key: e.id ?? `${e.name}-${t}`,
		originalIndex: t,
		resolvedColor: Ir(S, {
			tone: e.tone,
			color: e.color,
			index: t
		})
	})), [t, S]), E = y(() => T.filter((e) => !C[e.key]), [T, C]), O = (e) => {
		w((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, k = e.length === 0 || t.length === 0, A = p ?? t.length > 1, j = y(() => E.map((e) => ({
		id: e.key,
		label: e.name,
		data: e.data,
		color: e.resolvedColor,
		area: a === "area",
		curve: c === "smooth" ? "monotoneX" : "linear",
		stack: l ? "total" : void 0,
		showMark: d,
		valueFormatter: (e) => e === null ? "" : Rr(e, h)
	})), [
		E,
		a,
		c,
		l,
		d,
		h
	]), M = m ? Ir(S, { tone: m.tone ?? "warning" }) : void 0;
	return /* @__PURE__ */ s(jr, {
		title: n,
		subtitle: r,
		actions: i,
		framed: g,
		loading: _,
		isEmpty: k,
		emptyMessage: v,
		height: u,
		children: [/* @__PURE__ */ o(D, {
			sx: { width: "100%" },
			children: E.length === 0 ? /* @__PURE__ */ o(D, {
				sx: {
					height: u,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: "text.secondary",
					typography: "body2"
				},
				children: "All series hidden — click a legend item below to display."
			}) : /* @__PURE__ */ o(Xt, {
				height: u,
				series: j,
				xAxis: [{
					scaleType: "point",
					data: e
				}],
				yAxis: [{
					width: 52,
					valueFormatter: (e) => Lr(e, h)
				}],
				grid: { horizontal: f },
				hideLegend: !0,
				onMarkClick: b ? (t, n) => {
					let r = E.find((e) => e.key === n.seriesId);
					if (!r) return;
					let i = n.dataIndex ?? 0;
					b({
						category: e[i] ?? "",
						categoryIndex: i,
						seriesName: r.name,
						seriesIndex: r.originalIndex,
						value: r.data[i] ?? 0
					});
				} : void 0,
				margin: {
					top: 16,
					right: 16,
					bottom: 28,
					left: 8
				},
				children: m && M ? /* @__PURE__ */ o(Yt, {
					y: m.value,
					label: m.label,
					lineStyle: {
						stroke: M,
						strokeDasharray: "6 4",
						strokeWidth: 1.5
					},
					labelStyle: {
						fill: M,
						fontSize: 11,
						fontWeight: 600
					}
				}) : null
			})
		}), A ? /* @__PURE__ */ o(Mr, {
			items: T.map((e) => ({
				id: e.key,
				label: e.name,
				color: e.resolvedColor,
				hidden: !!C[e.key]
			})),
			onToggle: T.length > 1 ? O : void 0
		}) : null]
	});
}
// src/components/List.tsx
function ca({ items: e, divided: t = !0 }) {
	return /* @__PURE__ */ o(K, {
		variant: "outlined",
		sx: {
			borderRadius: 2,
			overflow: "hidden"
		},
		children: /* @__PURE__ */ o(mt, {
			disablePadding: !0,
			children: e.map((n, r) => {
				let i = /* @__PURE__ */ s(a, { children: [
					n.avatarName ? /* @__PURE__ */ o(Qt, { children: /* @__PURE__ */ o(Qn, {
						name: n.avatarName,
						size: "sm"
					}) }) : null,
					/* @__PURE__ */ o($t, {
						primary: n.title,
						secondary: n.subtitle
					}),
					n.meta ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						children: n.meta
					}) : null
				] });
				return /* @__PURE__ */ s(p, { children: [n.onClick ? /* @__PURE__ */ o(ht, {
					onClick: n.onClick,
					children: i
				}) : /* @__PURE__ */ o(Zt, { children: i }), t && r < e.length - 1 ? /* @__PURE__ */ o(qe, {}) : null] }, n.id);
			})
		})
	});
}
// src/components/MetricBreakdown.tsx
var la = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
};
function ua({ items: e, title: t, subtitle: n, actions: r, totalLabel: i, totalValue: a, variant: c = "both", showPercentage: l = !0, valueFormatter: u, framed: f = !0, loading: p = !1, emptyMessage: m = "No breakdown data available." }) {
	let h = He(), [g, _] = x(null), v = y(() => {
		let t = e.reduce((e, t) => e + Math.max(0, t.value), 0), n = Math.max(1, ...e.map((e) => Math.max(0, e.value)));
		return e.map((e, r) => {
			let i = Math.max(0, e.value), a = t > 0 ? i / t * 100 : 0, o = i / n * 100;
			return {
				...e,
				key: e.id ?? `${e.label}-${r}`,
				safeValue: i,
				pct: a,
				barPct: o,
				resolvedColor: Ir(h, {
					tone: e.tone,
					color: e.color,
					index: r
				})
			};
		});
	}, [e, h]), b = y(() => v.reduce((e, t) => e + t.safeValue, 0), [v]), S = e.length === 0 || b <= 0;
	return /* @__PURE__ */ o(jr, {
		title: t,
		subtitle: n,
		actions: r,
		framed: f,
		loading: p,
		isEmpty: S,
		emptyMessage: m,
		height: 180,
		children: /* @__PURE__ */ s(D, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 2
			},
			children: [
				i || a !== void 0 ? /* @__PURE__ */ s(D, {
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
				c === "both" || c === "stacked-bar" ? /* @__PURE__ */ o(D, {
					sx: {
						display: "flex",
						width: "100%",
						height: 12,
						borderRadius: 999,
						overflow: "hidden",
						gap: "2px",
						bgcolor: h.palette.mode === "dark" ? J(h.palette.common.white, .08) : J(h.palette.common.black, .06)
					},
					children: v.map((e) => {
						let t = e.displayValue ?? Rr(e.safeValue, u), n = g !== null && g !== e.key;
						return /* @__PURE__ */ o(X, {
							title: `${e.label}: ${t} (${e.pct.toFixed(1)}%)`,
							arrow: !0,
							children: /* @__PURE__ */ o(D, {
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
				c === "both" || c === "rows" ? /* @__PURE__ */ o(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: 1.5
					},
					children: v.map((e) => {
						let t = e.displayValue ?? Rr(e.safeValue, u), n = g === e.key;
						return /* @__PURE__ */ s(D, {
							onMouseEnter: () => _(e.key),
							onMouseLeave: () => _(null),
							sx: {
								display: "flex",
								flexDirection: "column",
								gap: .6,
								opacity: g !== null && !n ? .5 : 1,
								transition: "opacity 150ms ease"
							},
							children: [/* @__PURE__ */ s(D, {
								sx: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1.5
								},
								children: [/* @__PURE__ */ s(D, {
									sx: {
										display: "inline-flex",
										alignItems: "center",
										gap: 1,
										minWidth: 0
									},
									children: [/* @__PURE__ */ o(D, { sx: {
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
								}), /* @__PURE__ */ s(D, {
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
												color: la[e.changeTone ?? "neutral"]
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
							}), /* @__PURE__ */ o(D, {
								sx: {
									width: "100%",
									height: 6,
									borderRadius: 999,
									overflow: "hidden",
									bgcolor: h.palette.mode === "dark" ? J(h.palette.common.white, .08) : J(h.palette.common.black, .05)
								},
								children: /* @__PURE__ */ o(D, { sx: {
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
function da({ label: e, name: t, options: n, value: r, defaultValue: i = [], placeholder: a = "Select options", onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i), g = r === void 0 ? m : r, _ = new Map(n.map((e) => [e.value, e.label])), y = !!a;
	return /* @__PURE__ */ s(en, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(nn, {
				id: p,
				shrink: y ? !0 : void 0,
				children: e
			}) : null,
			/* @__PURE__ */ o(rn, {
				multiple: !0,
				labelId: e ? p : void 0,
				label: e,
				name: t,
				value: g,
				displayEmpty: y,
				notched: y ? !0 : void 0,
				onChange: (e) => {
					let t = e.target.value, n = typeof t == "string" ? t.split(",") : t;
					r === void 0 && h(n), c?.(n);
				},
				renderValue: (e) => e.length === 0 ? /* @__PURE__ */ o(D, {
					component: "span",
					sx: { color: "text.secondary" },
					children: a
				}) : /* @__PURE__ */ o(D, {
					sx: {
						display: "flex",
						flexWrap: "wrap",
						gap: .5
					},
					children: e.map((e) => /* @__PURE__ */ o(Z, {
						label: _.get(e) ?? e,
						size: "small"
					}, e))
				}),
				children: n.map((e) => /* @__PURE__ */ o(wt, {
					value: e.value,
					children: e.label
				}, e.value))
			}),
			l || u ? /* @__PURE__ */ o(tn, { children: l ?? u }) : null
		]
	});
}
// src/components/Navbar.tsx
function fa({ brand: e, links: t = [], actions: n, sticky: r = !0, fullWidth: i = !1 }) {
	return /* @__PURE__ */ o(an, {
		position: r ? "sticky" : "static",
		color: "default",
		elevation: 0,
		sx: {
			bgcolor: "background.paper",
			borderBottom: 1,
			borderColor: "divider"
		},
		children: /* @__PURE__ */ o(bt, {
			maxWidth: !i && "lg",
			children: /* @__PURE__ */ s(on, {
				disableGutters: !0,
				sx: {
					gap: 3,
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 3
					},
					children: [/* @__PURE__ */ o(D, {
						sx: {
							fontWeight: 700,
							fontSize: "1.125rem"
						},
						children: e
					}), t.length > 0 ? /* @__PURE__ */ o(D, {
						component: "nav",
						sx: {
							display: {
								xs: "none",
								sm: "flex"
							},
							gap: 2.5
						},
						children: t.map((e) => /* @__PURE__ */ o(ot, {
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
				}), n ? /* @__PURE__ */ o(D, {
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
function pa({ items: e, onMarkAllRead: t, onClear: n, emptyMessage: r = "You are all caught up." }) {
	let [i, c] = x(null), l = e.filter((e) => e.unread).length;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(G, {
		"aria-label": "Notifications",
		onClick: (e) => c(e.currentTarget),
		size: "small",
		sx: {
			border: 1,
			borderColor: "divider",
			borderRadius: 2
		},
		children: /* @__PURE__ */ o(sn, {
			badgeContent: l,
			color: "error",
			children: /* @__PURE__ */ o(Wn, {})
		})
	}), /* @__PURE__ */ s(Je, {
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
			/* @__PURE__ */ s(D, {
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
				}), /* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						gap: .5
					},
					children: [t && l > 0 ? /* @__PURE__ */ o(T, {
						size: "small",
						variant: "text",
						onClick: t,
						children: "Mark all read"
					}) : null, n && e.length > 0 ? /* @__PURE__ */ o(T, {
						size: "small",
						variant: "text",
						onClick: n,
						children: "Clear"
					}) : null]
				})]
			}),
			/* @__PURE__ */ o(qe, {}),
			e.length === 0 ? /* @__PURE__ */ o(D, {
				sx: {
					p: 3,
					textAlign: "center"
				},
				children: /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					children: r
				})
			}) : /* @__PURE__ */ o(D, {
				sx: {
					maxHeight: 340,
					overflowY: "auto"
				},
				children: e.map((t, n) => /* @__PURE__ */ s(p, { children: [/* @__PURE__ */ s(D, {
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
					children: [/* @__PURE__ */ o(D, { sx: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						mt: .75,
						flexShrink: 0,
						bgcolor: t.unread ? "primary.main" : "transparent"
					} }), /* @__PURE__ */ s(D, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ s(D, {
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
				}), n < e.length - 1 ? /* @__PURE__ */ o(qe, {}) : null] }, t.id))
			})
		]
	})] });
}
// src/components/NumberInput.tsx
function ma({ label: e, name: t, placeholder: n, value: r, defaultValue: i, min: a, max: s, step: c = 1, onChange: l, error: u, helperText: d, required: f = !1, disabled: p = !1, fullWidth: m = !0 }) {
	return /* @__PURE__ */ o(Re, {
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
function ha({ page: e, totalPages: t, onChange: n, size: r = "md" }) {
	return /* @__PURE__ */ o(cn, {
		page: e,
		count: t,
		onChange: (e, t) => n(t),
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		shape: "rounded"
	});
}
// src/components/PasswordInput.tsx
function ga({ label: e = "Password", name: t, placeholder: n, value: r, defaultValue: i, onChange: a, error: s, helperText: c, required: l = !1, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(!1);
	return /* @__PURE__ */ o(Re, {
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
		slotProps: { input: { endAdornment: /* @__PURE__ */ o(Le, {
			position: "end",
			children: /* @__PURE__ */ o(G, {
				"aria-label": f ? "Hide password" : "Show password",
				onClick: () => p((e) => !e),
				edge: "end",
				size: "small",
				disabled: u,
				children: /* @__PURE__ */ o(Vn, { off: f })
			})
		}) } }
	});
}
// src/components/Popover.tsx
var _a = {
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
function va({ trigger: e, children: t, placement: n = "bottom-start" }) {
	let [r, i] = x(null), c = _a[n];
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(D, {
		component: "span",
		sx: { display: "inline-flex" },
		onClick: (e) => i(e.currentTarget),
		children: e
	}), /* @__PURE__ */ o(Je, {
		open: !!r,
		anchorEl: r,
		onClose: () => i(null),
		anchorOrigin: c.anchor,
		transformOrigin: c.transform,
		children: /* @__PURE__ */ o(D, {
			sx: {
				p: 2,
				minWidth: 220
			},
			children: t
		})
	})] });
}
// src/components/ProfileMenu.tsx
var ya = {
	online: "#16A34A",
	away: "#D97706",
	busy: "#DC2626",
	offline: "#94A3B8"
};
function ba({ name: e, email: t, role: n, avatarSrc: r, status: i = "online", compact: c = !1, items: l }) {
	let [u, f] = x(null), m = !!u;
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s(D, {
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
			/* @__PURE__ */ s(D, {
				sx: {
					position: "relative",
					display: "inline-flex"
				},
				children: [/* @__PURE__ */ o(Qn, {
					name: e,
					src: r,
					size: "sm"
				}), /* @__PURE__ */ o(D, { sx: {
					position: "absolute",
					right: -1,
					bottom: -1,
					width: 10,
					height: 10,
					borderRadius: "50%",
					bgcolor: ya[i],
					border: "2px solid",
					borderColor: "background.paper"
				} })]
			}),
			c ? null : /* @__PURE__ */ s(D, {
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
			/* @__PURE__ */ o(Hn, {})
		]
	}), /* @__PURE__ */ s(Ct, {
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
			/* @__PURE__ */ s(D, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ s(D, {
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
					}), n ? /* @__PURE__ */ o(Z, {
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
			/* @__PURE__ */ o(qe, {}),
			l.map((e, t) => /* @__PURE__ */ s(p, { children: [e.dividerBefore ? /* @__PURE__ */ o(qe, {}) : null, /* @__PURE__ */ s(wt, {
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
				children: [/* @__PURE__ */ s(D, { children: [/* @__PURE__ */ o(d, {
					variant: "body2",
					sx: { fontWeight: 500 },
					children: e.label
				}), e.description ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: { display: "block" },
					children: e.description
				}) : null] }), e.badge ? /* @__PURE__ */ o(Z, {
					label: e.badge,
					size: "small"
				}) : null]
			})] }, `${e.label}-${t}`))
		]
	})] });
}
// src/components/ProductCard.tsx
var xa = {
	primary: "primary",
	success: "success",
	warning: "warning",
	error: "error",
	neutral: "default"
};
function Sa({ title: e, subtitle: t, metaText: n, imageUrl: r, secondaryImageUrl: i, priceLabel: a, originalPriceLabel: c, discountBadge: l, tagLabel: u, tagTone: f = "primary", inStock: p = !0, adding: m = !1, actionLabel: h, topRightSlot: g, onOpen: _, onAddToCart: v }) {
	let y = p ? h ?? "Add to Bag" : "Out of Stock";
	return /* @__PURE__ */ s(D, {
		component: "article",
		sx: (e) => {
			let t = e.surfaceStyle === "neumorphic" && e.neumorphic, n = e.surfaceStyle === "clay" && e.clay, r = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			return {
				display: "flex",
				flexDirection: "column",
				height: "100%",
				borderRadius: 3,
				overflow: "hidden",
				border: 1,
				borderColor: "divider",
				bgcolor: t ? e.neumorphic.surface : r ? r.surface : "background.paper",
				backgroundImage: e.surfaceStyle === "liquid-glass" ? e.liquidGlass?.sheen : void 0,
				backdropFilter: r?.blur,
				WebkitBackdropFilter: r?.blur,
				boxShadow: t ? e.neumorphic.raisedSm : n ? e.clay.claySm : r ? r.shadowMd : "0 2px 10px rgba(0, 0, 0, 0.04)",
				transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease",
				"&:hover": {
					transform: "translateY(-3px)",
					borderColor: "primary.main",
					boxShadow: t ? e.neumorphic.raisedMd : n ? e.clay.clayMd : r ? r.shadowLg : "0 14px 32px rgba(0, 0, 0, 0.12)"
				},
				"&:hover .da-product-primary-img": { transform: "scale(1.04)" },
				"&:hover .da-product-secondary-img": { opacity: 1 }
			};
		},
		children: [/* @__PURE__ */ s(D, {
			role: _ ? "button" : void 0,
			tabIndex: _ ? 0 : void 0,
			"aria-label": _ ? `View ${e}` : void 0,
			onClick: _,
			onKeyDown: _ ? (e) => {
				(e.key === "Enter" || e.key === " ") && (e.preventDefault(), _());
			} : void 0,
			sx: {
				position: "relative",
				width: "100%",
				aspectRatio: "4 / 3",
				overflow: "hidden",
				bgcolor: "action.hover",
				cursor: _ ? "pointer" : "default"
			},
			children: [
				r ? /* @__PURE__ */ o(D, {
					component: "img",
					src: r,
					alt: e,
					className: "da-product-primary-img",
					sx: {
						width: "100%",
						height: "100%",
						objectFit: "cover",
						display: "block",
						transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
					}
				}) : /* @__PURE__ */ o(D, {
					sx: {
						width: "100%",
						height: "100%",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						color: "text.disabled"
					},
					children: /* @__PURE__ */ o(ln, { fontSize: "large" })
				}),
				i ? /* @__PURE__ */ o(D, {
					component: "img",
					src: i,
					alt: `${e} alternate view`,
					className: "da-product-secondary-img",
					sx: {
						position: "absolute",
						inset: 0,
						width: "100%",
						height: "100%",
						objectFit: "cover",
						opacity: 0,
						transition: "opacity 280ms ease",
						pointerEvents: "none"
					}
				}) : null,
				u || l ? /* @__PURE__ */ s(yt, {
					direction: "row",
					spacing: .75,
					sx: {
						position: "absolute",
						top: 10,
						left: 10,
						zIndex: 2
					},
					children: [u ? /* @__PURE__ */ o(Z, {
						size: "small",
						label: u,
						color: xa[f],
						sx: {
							fontWeight: 700,
							fontSize: "0.7rem",
							height: 24,
							...f === "neutral" ? {
								bgcolor: "rgba(255, 255, 255, 0.92)",
								color: "#111827"
							} : {}
						}
					}) : null, l ? /* @__PURE__ */ o(Z, {
						size: "small",
						label: l,
						color: "success",
						sx: {
							fontWeight: 700,
							fontSize: "0.7rem",
							height: 24
						}
					}) : null]
				}) : null,
				g ? /* @__PURE__ */ o(D, {
					sx: {
						position: "absolute",
						top: 10,
						right: 10,
						zIndex: 2
					},
					onClick: (e) => e.stopPropagation(),
					children: g
				}) : null
			]
		}), /* @__PURE__ */ s(yt, {
			spacing: 1,
			sx: {
				p: 2,
				flex: 1,
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ s(D, {
				onClick: _,
				sx: { cursor: _ ? "pointer" : "default" },
				children: [
					t ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "primary.main",
						sx: {
							fontWeight: 700,
							letterSpacing: "0.06em",
							textTransform: "uppercase",
							display: "block",
							mb: .4
						},
						children: t
					}) : null,
					/* @__PURE__ */ o(d, {
						variant: "subtitle1",
						sx: {
							fontWeight: 700,
							lineHeight: 1.3,
							display: "-webkit-box",
							WebkitLineClamp: 2,
							WebkitBoxOrient: "vertical",
							overflow: "hidden"
						},
						children: e
					}),
					n ? /* @__PURE__ */ o(d, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							mt: .5
						},
						children: n
					}) : null
				]
			}), /* @__PURE__ */ s(yt, {
				spacing: 1.25,
				sx: { pt: .5 },
				children: [/* @__PURE__ */ s(yt, {
					direction: "row",
					spacing: 1,
					sx: { alignItems: "baseline" },
					children: [/* @__PURE__ */ o(d, {
						variant: "h6",
						sx: {
							fontWeight: 800,
							fontVariantNumeric: "tabular-nums",
							fontSize: "1.05rem"
						},
						children: a
					}), c ? /* @__PURE__ */ o(d, {
						variant: "body2",
						color: "text.disabled",
						sx: {
							textDecoration: "line-through",
							fontVariantNumeric: "tabular-nums"
						},
						children: c
					}) : null]
				}), v ? /* @__PURE__ */ o(T, {
					type: "button",
					variant: p ? "contained" : "outlined",
					size: "small",
					fullWidth: !0,
					disabled: !p || m,
					onClick: (e) => {
						e.stopPropagation(), v();
					},
					startIcon: m ? /* @__PURE__ */ o(E, {
						size: 14,
						color: "inherit"
					}) : /* @__PURE__ */ o(ln, { fontSize: "small" }),
					sx: {
						borderRadius: 2,
						py: .85,
						fontWeight: 700,
						textTransform: "none"
					},
					children: y
				}) : null]
			})]
		})]
	});
}
// src/components/Progress.tsx
function Ca({ value: e, label: t, showValue: n = !0, tone: r = "primary" }) {
	let i = Math.max(0, Math.min(100, e));
	return /* @__PURE__ */ s(D, {
		sx: { width: "100%" },
		children: [t || n ? /* @__PURE__ */ s(D, {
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
		}) : null, /* @__PURE__ */ o(un, {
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
// src/components/QuantityStepper.tsx
function wa({ value: e, min: t = 1, max: n, size: r = "md", disabled: i = !1, label: a, onChange: c }) {
	let l = !i && e > t, u = !i && (n === void 0 || e < n), f = r === "sm" ? 28 : 34;
	return /* @__PURE__ */ s(D, {
		role: "group",
		"aria-label": a ?? "Quantity selector",
		sx: (e) => ({
			display: "inline-flex",
			alignItems: "center",
			gap: r === "sm" ? .5 : 1,
			borderRadius: 999,
			px: .5,
			py: .25,
			border: 1,
			borderColor: "divider",
			bgcolor: e.surfaceStyle === "neumorphic" && e.neumorphic ? e.neumorphic.surface : "background.paper",
			boxShadow: e.surfaceStyle === "neumorphic" && e.neumorphic ? e.neumorphic.raisedSm : void 0
		}),
		children: [
			/* @__PURE__ */ o(G, {
				"aria-label": "Decrease quantity",
				size: "small",
				disabled: !l,
				onClick: (n) => {
					n.stopPropagation(), l && c(Math.max(t, e - 1));
				},
				sx: {
					width: f,
					height: f,
					borderRadius: 999
				},
				children: /* @__PURE__ */ o(fn, { fontSize: r === "sm" ? "small" : "medium" })
			}),
			/* @__PURE__ */ o(d, {
				component: "span",
				variant: r === "sm" ? "body2" : "body1",
				sx: {
					minWidth: r === "sm" ? 22 : 28,
					textAlign: "center",
					fontWeight: 600,
					fontVariantNumeric: "tabular-nums",
					userSelect: "none"
				},
				children: e
			}),
			/* @__PURE__ */ o(G, {
				"aria-label": "Increase quantity",
				size: "small",
				disabled: !u,
				onClick: (t) => {
					t.stopPropagation(), u && c(n === void 0 ? e + 1 : Math.min(n, e + 1));
				},
				sx: {
					width: f,
					height: f,
					borderRadius: 999
				},
				children: /* @__PURE__ */ o(dn, { fontSize: r === "sm" ? "small" : "medium" })
			})
		]
	});
}
// src/components/RadioGroup.tsx
function Ta({ label: e, name: t, options: n, value: r, defaultValue: i, direction: a = "column", onChange: c, error: l, disabled: u = !1 }) {
	return /* @__PURE__ */ s(en, {
		error: !!l,
		disabled: u,
		children: [
			e ? /* @__PURE__ */ o(pn, { children: e }) : null,
			/* @__PURE__ */ o(hn, {
				name: t,
				value: r,
				defaultValue: i,
				row: a === "row",
				onChange: (e, t) => c?.(t),
				children: n.map((e) => /* @__PURE__ */ o(lt, {
					value: e.value,
					disabled: u || e.disabled,
					control: /* @__PURE__ */ o(mn, { size: "small" }),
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
			l ? /* @__PURE__ */ o(tn, { children: l }) : null
		]
	});
}
// src/components/RadialGauge.tsx
var Ea = {
	sm: 148,
	md: 188,
	lg: 228
};
function Da({ value: e, min: t = 0, max: n = 100, label: r, subtitle: i, actions: a, variant: c = "semi", size: l = "md", thickness: u = 14, tone: f = "auto", valueFormatter: p, showMinMax: m = !1, framed: h = !1 }) {
	let g = He(), _ = Ea[l], v = n - t || 1, y = Math.max(t, Math.min(n, e)), b = (y - t) / v, x = Ir(g, { tone: f === "auto" ? b >= .7 ? "success" : b >= .4 ? "warning" : "error" : f }), S = g.palette.mode === "dark" ? J(g.palette.common.white, .1) : J(g.palette.common.black, .08), C = c === "semi", w = C ? Math.round(_ * .65) : _, T = Math.max(45, Math.min(88, 100 - Math.round(u / (_ / 2) * 100))), E = p ? p(y) : n === 100 && t === 0 ? `${Math.round(y)}%` : y.toLocaleString(), O = /* @__PURE__ */ s(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			textAlign: "center"
		},
		children: [
			/* @__PURE__ */ o(gn, {
				width: _,
				height: w,
				value: y,
				valueMin: t,
				valueMax: n,
				startAngle: C ? -90 : 0,
				endAngle: C ? 90 : 360,
				innerRadius: `${T}%`,
				outerRadius: "100%",
				cornerRadius: "50%",
				text: E,
				"aria-label": r ? `${r}: ${E}` : `Gauge: ${E}`,
				sx: {
					[`& .${_n.valueArc}`]: { fill: x },
					[`& .${_n.referenceArc}`]: { fill: S },
					[`& .${_n.valueText}`]: {
						fontSize: l === "sm" ? 20 : 28,
						fontWeight: 700,
						fill: g.palette.text.primary,
						transform: C ? "translate(0px, -6px)" : void 0
					}
				}
			}),
			!h && r ? /* @__PURE__ */ o(d, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 500,
					mt: .25
				},
				children: r
			}) : null,
			m ? /* @__PURE__ */ s(D, {
				sx: {
					width: _ - 16,
					display: "flex",
					justifyContent: "space-between",
					mt: .25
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
	return h ? /* @__PURE__ */ o(jr, {
		title: r,
		subtitle: i,
		actions: a,
		framed: !0,
		children: O
	}) : O;
}
// src/components/Rating.tsx
var Oa = {
	sm: "small",
	md: "medium",
	lg: "large"
};
function ka({ label: e, value: t, defaultValue: n = 0, max: r = 5, readOnly: i = !1, size: a = "md", onChange: c }) {
	let [l, u] = x(n);
	return /* @__PURE__ */ s(D, {
		sx: {
			display: "inline-flex",
			flexDirection: "column",
			gap: .5
		},
		children: [e ? /* @__PURE__ */ o(d, {
			variant: "body2",
			sx: { fontWeight: 500 },
			children: e
		}) : null, /* @__PURE__ */ o(vn, {
			value: t === void 0 ? l : t,
			max: r,
			readOnly: i,
			size: Oa[a],
			onChange: (e, n) => {
				let r = n ?? 0;
				t === void 0 && u(r), c?.(r);
			}
		})]
	});
}
// src/components/Section.tsx
var Aa = {
	sm: 4,
	md: 7,
	lg: 10
}, ja = {
	default: "background.default",
	subtle: "action.hover",
	paper: "background.paper"
};
function Ma({ id: e, children: t, surface: n = "default", spacing: r = "md" }) {
	return /* @__PURE__ */ o(D, {
		id: e,
		component: "section",
		sx: {
			width: "100%",
			py: Aa[r],
			bgcolor: ja[n]
		},
		children: t
	});
}
// src/components/SegmentedControl.tsx
function Na({ options: e, value: t, defaultValue: n, size: r = "md", onChange: i }) {
	let [a, s] = x(n ?? e[0]?.value ?? "");
	return /* @__PURE__ */ o(bn, {
		exclusive: !0,
		value: t === void 0 ? a : t,
		size: r === "sm" ? "small" : "medium",
		color: "primary",
		onChange: (e, n) => {
			n !== null && (t === void 0 && s(n), i?.(n));
		},
		children: e.map((e) => /* @__PURE__ */ o(yn, {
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
function Pa({ label: e, name: t, options: n, value: r, defaultValue: i = "", placeholder: a, onChange: c, error: l, helperText: u, disabled: d = !1, fullWidth: f = !0 }) {
	let p = v(), [m, h] = x(i), g = r === void 0 ? m : r, _ = !!a;
	return /* @__PURE__ */ s(en, {
		size: "small",
		fullWidth: f,
		error: !!l,
		disabled: d,
		children: [
			e ? /* @__PURE__ */ o(nn, {
				id: p,
				shrink: _ ? !0 : void 0,
				children: e
			}) : null,
			/* @__PURE__ */ s(rn, {
				labelId: e ? p : void 0,
				label: e,
				name: t,
				value: g,
				displayEmpty: _,
				notched: _ ? !0 : void 0,
				sx: _ && g === "" ? { "& .MuiSelect-select": { color: "text.secondary" } } : void 0,
				onChange: (e) => {
					let t = String(e.target.value);
					r === void 0 && h(t), c?.(t);
				},
				children: [a ? /* @__PURE__ */ o(wt, {
					value: "",
					disabled: !0,
					children: a
				}) : null, n.map((e) => /* @__PURE__ */ o(wt, {
					value: e.value,
					children: e.label
				}, e.value))]
			}),
			l || u ? /* @__PURE__ */ o(tn, { children: l ?? u }) : null
		]
	});
}
// src/components/Sidebar.tsx
var Fa = {
	sm: 220,
	md: 256,
	lg: 296
}, Ia = {
	primary: "primary",
	neutral: "default",
	success: "success",
	warning: "warning",
	error: "error"
};
function La(e) {
	return e ? typeof e == "string" ? /* @__PURE__ */ o(ar, {
		name: e,
		size: "sm"
	}) : e : null;
}
function Ra({ sections: e, variant: t = "default", activeVariant: n = "soft", width: r = "md", bordered: i = !0, collapsible: c = !1, collapsed: l, defaultCollapsed: u = !1, onCollapsedChange: f, header: m, collapsedHeader: h, footer: g }) {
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
	let T = t === "compact", E = t === "floating", O = t === "tinted", k = y ? 74 : Fa[r];
	function A(e) {
		return e ? n === "bar" ? (e) => ({
			bgcolor: J(e.palette.primary.main, .08),
			color: "primary.main",
			boxShadow: `inset 3px 0 0 ${e.palette.primary.main}`,
			borderRadius: "0 8px 8px 0",
			"&:hover": { bgcolor: J(e.palette.primary.main, .13) },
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
			bgcolor: J(e.palette.primary.main, .1),
			color: "primary.main",
			"&:hover": { bgcolor: J(e.palette.primary.main, .16) },
			"& .MuiListItemIcon-root": { color: "primary.main" }
		}) : { "&:hover": { bgcolor: "action.hover" } };
	}
	return /* @__PURE__ */ s(D, {
		component: "aside",
		sx: (e) => ({
			width: {
				xs: "100%",
				md: k
			},
			flexShrink: 0,
			transition: "width 180ms ease",
			bgcolor: O ? J(e.palette.text.primary, .025) : "background.paper",
			borderStyle: "solid",
			borderColor: J(e.palette.divider, .8),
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
			m || h || c ? /* @__PURE__ */ s(D, {
				sx: {
					px: y ? 1.25 : 2,
					py: T ? 1.25 : 1.75,
					display: "flex",
					alignItems: "center",
					justifyContent: y ? "center" : "space-between",
					gap: 1
				},
				children: [y ? h ? /* @__PURE__ */ o(D, { children: h }) : null : m ? /* @__PURE__ */ o(D, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: m
				}) : /* @__PURE__ */ o("span", {}), c ? /* @__PURE__ */ o(X, {
					title: y ? "Expand sidebar" : "Collapse sidebar",
					placement: "right",
					children: /* @__PURE__ */ o(G, {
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
						children: o(y ? re : ne, { fontSize: "small" })
					})
				}) : null]
			}) : null,
			/* @__PURE__ */ o(D, {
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
				children: e.map((e, t) => /* @__PURE__ */ s(D, { children: [e.title && !y ? /* @__PURE__ */ o(d, {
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
				}) : null, /* @__PURE__ */ o(mt, {
					disablePadding: !0,
					sx: {
						display: "flex",
						flexDirection: "column",
						gap: .35
					},
					children: e.items.map((e) => {
						let t = !!e.children?.length, r = !!b[e.label], i = La(e.icon), c = /* @__PURE__ */ s(ht, {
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
								...A(e.active)
							},
							children: [i ? /* @__PURE__ */ o(xn, {
								sx: {
									minWidth: y ? 0 : 32,
									color: e.active ? "inherit" : "text.secondary",
									justifyContent: "center"
								},
								children: i
							}) : null, y ? null : /* @__PURE__ */ s(a, { children: [
								/* @__PURE__ */ o($t, {
									primary: e.label,
									slotProps: { primary: {
										variant: "body2",
										noWrap: !0,
										sx: { fontWeight: e.active ? 600 : 500 }
									} }
								}),
								e.badge === void 0 ? null : /* @__PURE__ */ o(Z, {
									label: e.badge,
									size: "small",
									color: e.active && n === "pill" ? "default" : Ia[e.badgeTone ?? "primary"],
									sx: e.active && n === "pill" ? {
										bgcolor: "rgba(255,255,255,0.22)",
										color: "inherit"
									} : {
										height: 20,
										fontSize: "0.7rem"
									}
								}),
								t ? o(r ? N : te, { fontSize: "small" }) : null
							] })]
						});
						return /* @__PURE__ */ s(p, { children: [y ? /* @__PURE__ */ o(X, {
							title: e.label,
							placement: "right",
							arrow: !0,
							children: /* @__PURE__ */ o("span", { children: c })
						}) : c, t && !y ? /* @__PURE__ */ o(xt, {
							in: r,
							timeout: "auto",
							unmountOnExit: !0,
							children: /* @__PURE__ */ o(mt, {
								disablePadding: !0,
								sx: {
									pl: i ? 4 : 2,
									pt: .25,
									display: "flex",
									flexDirection: "column",
									gap: .25
								},
								children: e.children?.map((e) => /* @__PURE__ */ s(ht, {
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
										...A(e.active)
									},
									children: [/* @__PURE__ */ o($t, {
										primary: e.label,
										slotProps: { primary: {
											variant: "body2",
											noWrap: !0,
											sx: {
												fontSize: "0.8125rem",
												fontWeight: e.active ? 600 : 400
											}
										} }
									}), e.badge === void 0 ? null : /* @__PURE__ */ o(Z, {
										label: e.badge,
										size: "small",
										color: Ia[e.badgeTone ?? "neutral"],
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
			g && !y ? /* @__PURE__ */ o(D, {
				sx: (e) => ({
					p: T ? 1.5 : 2,
					borderStyle: "solid",
					borderWidth: 0,
					borderTopWidth: "1px",
					borderColor: J(e.palette.divider, .7)
				}),
				children: g
			}) : null
		]
	});
}
// src/components/Sparkline.tsx
function za({ data: e, labels: t, variant: n = "area", curve: r = "smooth", tone: i = "primary", color: a, height: s = 44, width: c = "100%", interactive: l = !0, valueFormatter: u, ariaLabel: d = "Sparkline trend chart" }) {
	let f = Ir(He(), {
		tone: i,
		color: a
	});
	if (e.length === 0) return /* @__PURE__ */ o(D, {
		sx: {
			width: c,
			height: s,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			color: "text.disabled",
			fontSize: 12
		},
		children: "—"
	});
	let p = n === "bar";
	return /* @__PURE__ */ o(D, {
		role: "img",
		"aria-label": d,
		sx: {
			width: c,
			height: s,
			"& svg": { overflow: "visible" }
		},
		children: /* @__PURE__ */ o(Sn, {
			data: e,
			plotType: p ? "bar" : "line",
			area: n === "area",
			curve: r === "smooth" ? "monotoneX" : "linear",
			color: f,
			height: s,
			width: typeof c == "number" ? c : void 0,
			showTooltip: l,
			showHighlight: l,
			xAxis: t && t.length > 0 ? {
				scaleType: p ? "band" : "point",
				data: t
			} : void 0,
			valueFormatter: (e) => e === null ? "" : Rr(e, u),
			margin: {
				top: 4,
				right: 4,
				bottom: 4,
				left: 4
			}
		})
	});
}
// src/components/Slider.tsx
function Ba({ label: e, value: t, defaultValue: n = 50, min: r = 0, max: i = 100, step: a = 1, showValue: c = !0, onChange: l, disabled: u = !1 }) {
	let [f, p] = x(n), m = t === void 0 ? f : t;
	return /* @__PURE__ */ s(D, {
		sx: { width: "100%" },
		children: [e || c ? /* @__PURE__ */ s(D, {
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
		}) : null, /* @__PURE__ */ o(Ut, {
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
var Va = {
	sm: 18,
	md: 28,
	lg: 40
};
function Ha({ size: e = "md", label: t }) {
	return /* @__PURE__ */ s(D, {
		role: "status",
		sx: {
			display: "inline-flex",
			alignItems: "center",
			gap: 1.5
		},
		children: [/* @__PURE__ */ o(E, {
			size: Va[e],
			color: "primary"
		}), t ? /* @__PURE__ */ o(d, {
			variant: "body2",
			color: "text.secondary",
			children: t
		}) : null]
	});
}
// src/components/StatCard.tsx
var Ua = {
	positive: "success.main",
	negative: "error.main",
	neutral: "text.secondary"
}, Wa = {
	positive: "success",
	negative: "error",
	neutral: "primary"
};
function Ga({ label: e, value: t, change: n, changeTone: r = "neutral", helperText: i, icon: a, sparkline: c, sparklineLabels: l, sparklineVariant: u = "area", sparklineTone: f, progress: p, progressLabel: m, footer: h }) {
	let g = typeof a == "string" ? /* @__PURE__ */ o(ar, {
		name: a,
		size: "sm",
		tone: "primary"
	}) : a, _ = r === "negative" ? "error" : r === "positive" ? "success" : "primary";
	return /* @__PURE__ */ o(nt, {
		elevation: 0,
		children: /* @__PURE__ */ s(rt, {
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 1
			},
			children: [
				/* @__PURE__ */ s(D, {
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
					}), g ? /* @__PURE__ */ o(D, {
						sx: (e) => ({
							width: 32,
							height: 32,
							borderRadius: 1.5,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							bgcolor: J(e.palette.primary.main, .1),
							flexShrink: 0
						}),
						children: g
					}) : null]
				}),
				/* @__PURE__ */ s(D, {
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
							color: Ua[r]
						},
						children: n
					}) : null]
				}),
				i ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					children: i
				}) : null,
				c && c.length > 0 ? /* @__PURE__ */ o(D, {
					sx: { mt: .5 },
					children: /* @__PURE__ */ o(za, {
						data: c,
						labels: l,
						variant: u,
						tone: f ?? Wa[r],
						height: 40,
						ariaLabel: `${e} trend`
					})
				}) : null,
				p === void 0 ? null : /* @__PURE__ */ o(D, {
					sx: { mt: .5 },
					children: /* @__PURE__ */ o(Ca, {
						value: p,
						label: m,
						showValue: !0,
						tone: _
					})
				}),
				h ? /* @__PURE__ */ o(D, {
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
var Ka = {
	sm: {
		badge: 22,
		icon: 15,
		dot: 10,
		fontSize: "0.75rem"
	},
	md: {
		badge: 28,
		icon: 18,
		dot: 12,
		fontSize: "0.82rem"
	},
	lg: {
		badge: 34,
		icon: 20,
		dot: 14,
		fontSize: "0.9rem"
	}
};
function qa(e, t, n, r, i, a) {
	let o = !!(r || e.disabled || e.status === "disabled"), s = !o && e.status === "error", c = !o && e.status === "warning", l = !o && e.status === "success", u = !o && !s && !c && (l || e.status === "completed" || !!e.completed || t < n && e.status !== "pending" && e.status !== "active");
	return {
		isDisabled: o,
		isError: s,
		isWarning: c,
		isSuccess: l,
		isCompleted: u,
		isActive: !o && (e.status === "active" || t === n),
		isClickable: a && !o && (i || u || s || c || t <= n)
	};
}
var Ja = Ve(kn, { shouldForwardProp: (e) => e !== "connectorVariant" })(({ theme: e, connectorVariant: t }) => ({
	[`&.${An.alternativeLabel}`]: { top: 13 },
	[`& .${An.line}`]: {
		borderColor: e.palette.divider,
		borderTopStyle: t === "dashed" ? "dashed" : "solid",
		borderLeftStyle: t === "dashed" ? "dashed" : "solid"
	},
	[`&.${An.active} .${An.line}`]: { borderColor: e.palette.primary.main },
	[`&.${An.completed} .${An.line}`]: { borderColor: e.palette.primary.main }
}));
function Ya({ stepNumber: e, step: t, state: n, variant: r, size: i }) {
	let a = He(), s = Ka[i];
	if (r === "dot") {
		let e = n.isDisabled ? a.palette.action.disabled : n.isError ? a.palette.error.main : n.isWarning ? a.palette.warning.main : n.isSuccess ? a.palette.success.main : n.isCompleted || n.isActive ? a.palette.primary.main : a.palette.text.disabled;
		return /* @__PURE__ */ o(D, {
			sx: {
				width: s.badge,
				height: s.badge,
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center"
			},
			children: /* @__PURE__ */ o(D, { sx: {
				width: s.dot,
				height: s.dot,
				borderRadius: "50%",
				bgcolor: e,
				boxShadow: n.isActive ? `0 0 0 4px ${J(e, .2)}` : "none",
				transition: "all 150ms ease"
			} })
		});
	}
	if (n.isError) return /* @__PURE__ */ o(wn, {
		color: "error",
		sx: { fontSize: s.badge }
	});
	if (n.isWarning) return /* @__PURE__ */ o(Tn, {
		color: "warning",
		sx: { fontSize: s.badge }
	});
	if (n.isSuccess) return /* @__PURE__ */ o(Cn, {
		color: "success",
		sx: { fontSize: s.badge }
	});
	if (n.isCompleted) return /* @__PURE__ */ o(Cn, {
		color: "primary",
		sx: { fontSize: s.badge }
	});
	let c = n.isDisabled ? a.palette.action.disabledBackground : n.isActive ? a.palette.primary.main : J(a.palette.text.primary, .08), l = n.isDisabled ? a.palette.action.disabled : n.isActive ? a.palette.primary.contrastText : a.palette.text.secondary;
	return /* @__PURE__ */ o(D, {
		sx: {
			width: s.badge,
			height: s.badge,
			borderRadius: "50%",
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			bgcolor: c,
			color: l,
			fontWeight: 700,
			fontSize: s.fontSize,
			boxShadow: n.isActive ? `0 0 0 3px ${J(a.palette.primary.main, .18)}` : "none",
			transition: "all 150ms ease",
			"& svg": { fontSize: s.icon }
		},
		children: t.icon ?? e
	});
}
function Xa(e, t) {
	let n = t.isError ? e.errorMessage ?? e.description : null;
	if (n) return /* @__PURE__ */ o(d, {
		variant: "caption",
		color: "error",
		sx: { display: "block" },
		children: n
	});
	if (e.description) return /* @__PURE__ */ o(d, {
		variant: "caption",
		color: t.isDisabled ? "text.disabled" : "text.secondary",
		sx: { display: "block" },
		children: e.description
	});
}
function Za({ steps: e, activeStep: t, orientation: n = "horizontal", variant: r = "default", size: i = "md", alternativeLabel: a = !1, nonLinear: c = !1, disabled: l = !1, connectorVariant: u = "solid", showStepContent: f = !0, onStepClick: p, sx: m }) {
	let h = He(), g = e[t];
	return r === "pills" ? /* @__PURE__ */ s(D, {
		sx: m,
		children: [/* @__PURE__ */ o(D, {
			sx: {
				display: "flex",
				flexDirection: n === "vertical" ? "column" : "row",
				flexWrap: n === "vertical" ? "nowrap" : "wrap",
				gap: 1.25
			},
			children: e.map((e, r) => {
				let a = qa(e, r, t, l, c, !!p), u = typeof e.optional == "string" ? e.optional : e.optional ? "Optional" : null, f = a.isError ? h.palette.error.main : a.isWarning ? h.palette.warning.main : a.isSuccess ? h.palette.success.main : a.isActive || a.isCompleted ? h.palette.primary.main : h.palette.divider, m = a.isDisabled ? h.palette.action.disabledBackground : a.isError ? J(h.palette.error.main, .06) : a.isWarning ? J(h.palette.warning.main, .07) : a.isSuccess ? J(h.palette.success.main, .06) : a.isActive ? J(h.palette.primary.main, .08) : h.palette.background.paper;
				return /* @__PURE__ */ s(En, {
					disabled: !a.isClickable,
					"aria-current": a.isActive ? "step" : void 0,
					"aria-disabled": a.isDisabled || void 0,
					onClick: () => {
						a.isClickable && p?.(r, e);
					},
					sx: {
						flex: n === "horizontal" ? "1 1 180px" : "0 0 auto",
						display: "flex",
						alignItems: "flex-start",
						justifyContent: "flex-start",
						textAlign: "left",
						gap: 1.25,
						px: i === "sm" ? 1.25 : 1.75,
						py: i === "sm" ? 1 : 1.25,
						borderRadius: 2,
						border: "1.5px solid",
						borderColor: a.isActive || a.isError || a.isWarning || a.isSuccess ? f : "divider",
						bgcolor: m,
						opacity: a.isDisabled ? .55 : 1,
						cursor: a.isClickable ? "pointer" : "default",
						transition: "border-color 150ms ease, background-color 150ms ease",
						"&:hover": a.isClickable ? { borderColor: f } : void 0
					},
					children: [/* @__PURE__ */ o(D, {
						sx: {
							pt: .15,
							flexShrink: 0
						},
						children: /* @__PURE__ */ o(Ya, {
							stepNumber: r + 1,
							step: e,
							state: a,
							variant: "default",
							size: i
						})
					}), /* @__PURE__ */ s(D, {
						sx: {
							minWidth: 0,
							flex: 1
						},
						children: [/* @__PURE__ */ s(D, {
							sx: {
								display: "flex",
								alignItems: "center",
								gap: .75,
								flexWrap: "wrap"
							},
							children: [/* @__PURE__ */ o(d, {
								variant: i === "sm" ? "caption" : "body2",
								sx: {
									fontWeight: a.isActive ? 700 : 600,
									color: a.isDisabled ? "text.disabled" : a.isError ? "error.main" : "text.primary"
								},
								children: e.label
							}), u ? /* @__PURE__ */ o(Z, {
								size: "small",
								label: u,
								variant: "outlined",
								sx: {
									height: 18,
									fontSize: "0.65rem"
								}
							}) : null]
						}), Xa(e, a)]
					})]
				}, e.id ?? `${e.label}-${r}`);
			})
		}), f && g?.content ? /* @__PURE__ */ o(D, {
			sx: { mt: 2 },
			children: g.content
		}) : null]
	}) : /* @__PURE__ */ s(D, {
		sx: m,
		children: [/* @__PURE__ */ o(Nn, {
			activeStep: t,
			orientation: n,
			alternativeLabel: n === "horizontal" && a,
			nonLinear: c,
			connector: /* @__PURE__ */ o(Ja, { connectorVariant: u }),
			children: e.map((e, a) => {
				let u = qa(e, a, t, l, c, !!p), m = typeof e.optional == "string" ? e.optional : e.optional ? "Optional" : null, h = /* @__PURE__ */ s(D, { children: [m ? /* @__PURE__ */ o(d, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						display: "block",
						fontStyle: "italic"
					},
					children: m
				}) : null, Xa(e, u)] }), g = !!(m || e.description || u.isError && e.errorMessage), _ = /* @__PURE__ */ o(Mn, {
					error: u.isError,
					optional: g ? h : void 0,
					slots: { stepIcon: (t) => /* @__PURE__ */ o(Ya, {
						stepNumber: a + 1,
						step: e,
						state: u,
						variant: r === "dot" ? "dot" : "default",
						size: i
					}) },
					sx: {
						opacity: u.isDisabled ? .55 : 1,
						"& .MuiStepLabel-label": {
							fontWeight: u.isActive ? 600 : 500,
							color: u.isWarning ? "warning.main" : u.isSuccess ? "success.main" : void 0
						}
					},
					children: e.label
				});
				return /* @__PURE__ */ s(Dn, {
					active: u.isActive,
					completed: u.isCompleted,
					disabled: u.isDisabled,
					children: [u.isClickable ? /* @__PURE__ */ o(On, {
						onClick: () => p?.(a, e),
						sx: { textAlign: "left" },
						children: _
					}) : _, n === "vertical" && f && e.content ? /* @__PURE__ */ o(jn, { children: e.content }) : null]
				}, e.id ?? `${e.label}-${a}`);
			})
		}), n === "horizontal" && f && g?.content ? /* @__PURE__ */ o(D, {
			sx: { mt: 2 },
			children: g.content
		}) : null]
	});
}
// src/components/Switch.tsx
function Qa({ label: e, checked: t, defaultChecked: n, onChange: r, disabled: i = !1 }) {
	return /* @__PURE__ */ o(lt, {
		label: e,
		disabled: i,
		control: /* @__PURE__ */ o(Wt, {
			checked: t,
			defaultChecked: n,
			onChange: (e, t) => r?.(t)
		})
	});
}
// src/components/Tabs.tsx
function $a({ items: e, value: t, defaultValue: n, onChange: r }) {
	let i = e[0]?.value ?? "", [a, c] = x(n ?? i), l = t === void 0 ? a : t, u = e.find((e) => e.value === l);
	return /* @__PURE__ */ s(D, { children: [/* @__PURE__ */ o(Fn, {
		value: l,
		onChange: (e, n) => {
			t === void 0 && c(n), r?.(n);
		},
		sx: (e) => ({
			borderBottom: +(e.surfaceStyle === "default"),
			borderColor: "divider"
		}),
		children: e.map((e) => /* @__PURE__ */ o(Pn, {
			value: e.value,
			label: e.label,
			disabled: e.disabled
		}, e.value))
	}), u?.content === void 0 ? null : /* @__PURE__ */ o(D, {
		sx: { pt: 2 },
		children: u.content
	})] });
}
// src/components/TagInput.tsx
function eo({ label: e, value: t, defaultValue: n = [], placeholder: r = "Type and press Enter...", maxTags: i, onChange: a, error: c, helperText: l, disabled: u = !1, fullWidth: d = !0 }) {
	let [f, p] = x(n), [m, h] = x(""), g = t === void 0 ? f : t;
	function _(e) {
		t === void 0 && p(e), a?.(e);
	}
	function v(e) {
		let t = e.trim();
		t && (g.includes(t) ? h("") : i !== void 0 && g.length >= i || (_([...g, t]), h("")));
	}
	return /* @__PURE__ */ s(D, {
		sx: {
			width: d ? "100%" : "auto",
			display: "flex",
			flexDirection: "column",
			gap: 1
		},
		children: [/* @__PURE__ */ o(Re, {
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
		}), g.length > 0 ? /* @__PURE__ */ o(D, {
			sx: {
				display: "flex",
				flexWrap: "wrap",
				gap: .75
			},
			children: g.map((e) => /* @__PURE__ */ o(Z, {
				label: e,
				size: "small",
				onDelete: u ? void 0 : () => _(g.filter((t) => t !== e))
			}, e))
		}) : null]
	});
}
// src/components/Textarea.tsx
function to({ label: e, name: t, placeholder: n, rows: r = 4, value: i, defaultValue: a, onChange: s, error: c, helperText: l, required: u = !1, disabled: d = !1, fullWidth: f = !0 }) {
	return /* @__PURE__ */ o(Re, {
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
function no({ label: e, name: t, value: n, defaultValue: r, onChange: i, error: a, helperText: s, required: c = !1, disabled: l = !1, fullWidth: u = !0 }) {
	return /* @__PURE__ */ o(Re, {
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
var ro = {
	neutral: "text.disabled",
	primary: "primary.main",
	success: "success.main",
	warning: "warning.main",
	error: "error.main"
};
function io({ items: e }) {
	return /* @__PURE__ */ o(D, {
		sx: {
			display: "flex",
			flexDirection: "column"
		},
		children: e.map((t, n) => {
			let r = n === e.length - 1;
			return /* @__PURE__ */ s(D, {
				sx: {
					display: "flex",
					gap: 2
				},
				children: [/* @__PURE__ */ s(D, {
					sx: {
						display: "flex",
						flexDirection: "column",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ o(D, { sx: {
						width: 12,
						height: 12,
						borderRadius: "50%",
						mt: .75,
						bgcolor: ro[t.tone ?? "primary"],
						flexShrink: 0
					} }), r ? null : /* @__PURE__ */ o(D, { sx: {
						width: 2,
						flex: 1,
						minHeight: 28,
						bgcolor: "divider",
						my: .5
					} })]
				}), /* @__PURE__ */ s(D, {
					sx: {
						pb: r ? 0 : 2.5,
						flex: 1
					},
					children: [/* @__PURE__ */ s(D, {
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
var ao = {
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
function oo({ open: e, message: t, title: n, tone: r = "info", variant: i = "filled", position: a = "bottom-right", durationMs: c = 4e3, onClose: l, actionLabel: u, onAction: d }) {
	return /* @__PURE__ */ o(In, {
		open: e,
		autoHideDuration: c,
		onClose: (e, t) => {
			t !== "clickaway" && l();
		},
		anchorOrigin: ao[a],
		children: /* @__PURE__ */ s(S, {
			severity: r,
			variant: i,
			onClose: l,
			sx: {
				minWidth: 280,
				boxShadow: 3
			},
			action: u && d ? /* @__PURE__ */ o(T, {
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
var so = m(null), co = {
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
function lo({ children: e, position: t = "bottom-right", maxToasts: n = 4 }) {
	let r = g(so), [i, c] = x([]), l = b(/* @__PURE__ */ new Map()), u = h((e) => {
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
	return r ? /* @__PURE__ */ o(a, { children: e }) : /* @__PURE__ */ s(so.Provider, {
		value: p,
		children: [e, i.length > 0 ? /* @__PURE__ */ o(D, {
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
				...co[t]
			},
			children: i.map((e) => /* @__PURE__ */ s(S, {
				severity: e.tone ?? "info",
				variant: e.variant ?? "filled",
				onClose: () => u(e.id),
				sx: { boxShadow: 4 },
				action: e.actionLabel && e.onAction ? /* @__PURE__ */ o(T, {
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
function uo() {
	let e = g(so);
	if (!e) throw Error("useToast must be used inside ThemeProvider or ToastProvider.");
	return e;
}
// src/components/Tooltip.tsx
function fo({ content: e, placement: t = "top", children: n }) {
	return /* @__PURE__ */ o(X, {
		title: e,
		placement: t,
		arrow: !0,
		children: n
	});
}
// src/components/TreeView.tsx
function po({ items: e, title: t, subtitle: n, actions: r, multiSelect: a = !1, checkboxSelection: c = !1, selectedItems: l, defaultSelectedItems: u, onSelectedItemsChange: f, expandedItems: p, defaultExpandedItems: m, onExpandedItemsChange: h, framed: g = !0, emptyMessage: _ = "No tree items available." }) {
	let v = /* @__PURE__ */ s(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			gap: 1.5
		},
		children: [t || n || r ? /* @__PURE__ */ s(D, {
			sx: {
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "space-between",
				gap: 2
			},
			children: [/* @__PURE__ */ s(D, {
				sx: { minWidth: 0 },
				children: [t ? /* @__PURE__ */ o(d, {
					variant: "h6",
					component: "h3",
					sx: { fontWeight: 600 },
					children: t
				}) : null, n ? /* @__PURE__ */ o(d, {
					variant: "body2",
					color: "text.secondary",
					sx: { mt: .25 },
					children: n
				}) : null]
			}), r]
		}) : null, e.length === 0 ? /* @__PURE__ */ o(or, {
			title: _,
			icon: "layers",
			compact: !0
		}) : a ? /* @__PURE__ */ o(Ln, {
			items: e,
			multiSelect: !0,
			checkboxSelection: c,
			selectedItems: Array.isArray(l) ? l : void 0,
			defaultSelectedItems: Array.isArray(u) ? u : void 0,
			onSelectedItemsChange: (e, t) => f?.(t),
			expandedItems: p,
			defaultExpandedItems: m,
			onExpandedItemsChange: (e, t) => h?.(t),
			isItemDisabled: (e) => !!e.disabled
		}) : /* @__PURE__ */ o(Ln, {
			items: e,
			checkboxSelection: c,
			selectedItems: typeof l == "string" || l === null ? l : void 0,
			defaultSelectedItems: typeof u == "string" || u === null ? u : void 0,
			onSelectedItemsChange: (e, t) => f?.(t),
			expandedItems: p,
			defaultExpandedItems: m,
			onExpandedItemsChange: (e, t) => h?.(t),
			isItemDisabled: (e) => !!e.disabled
		})]
	});
	return g ? /* @__PURE__ */ o(K, {
		variant: "outlined",
		sx: (e) => {
			if (e.surfaceStyle === "neumorphic" && e.neumorphic) return {
				p: 2.5,
				borderRadius: 3,
				boxShadow: e.neumorphic.raisedMd
			};
			let t = e.surfaceStyle === "liquid-glass" ? e.liquidGlass : e.surfaceStyle === "glass" ? e.glass : void 0;
			return t ? {
				p: 2.5,
				borderRadius: e.surfaceStyle === "liquid-glass" ? 4 : 3,
				boxShadow: t.shadowMd,
				backdropFilter: t.blur,
				WebkitBackdropFilter: t.blur
			} : e.surfaceStyle === "clay" && e.clay ? {
				p: 2.5,
				borderRadius: 4,
				boxShadow: e.clay.clayMd
			} : {
				p: 2.5,
				borderRadius: 2.5,
				boxShadow: (e.tokens?.spacing.shadows ?? i.spacing.shadows).sm
			};
		},
		children: v
	}) : v;
}
// src/theme/clay.ts
function mo(e, t, n) {
	return e === "dark" ? {
		canvas: "#141824",
		backdrop: [`radial-gradient(at 15% 15%, ${J(t, .16)} 0px, transparent 52%)`, `radial-gradient(at 85% 80%, ${J(n, .14)} 0px, transparent 52%)`].join(", "),
		surface: "#22283A",
		surfaceSoft: "#1B2030",
		border: "rgba(255, 255, 255, 0.08)",
		claySm: "0 10px 20px rgba(0, 0, 0, 0.36), inset -4px -4px 8px rgba(0, 0, 0, 0.38), inset 4px 4px 8px rgba(255, 255, 255, 0.09)",
		clayMd: "0 18px 36px rgba(0, 0, 0, 0.44), inset -6px -6px 14px rgba(0, 0, 0, 0.42), inset 6px 6px 14px rgba(255, 255, 255, 0.10)",
		clayLg: "0 26px 52px rgba(0, 0, 0, 0.54), inset -8px -8px 18px rgba(0, 0, 0, 0.46), inset 8px 8px 18px rgba(255, 255, 255, 0.12)",
		clayPressed: "0 4px 10px rgba(0, 0, 0, 0.30), inset 4px 4px 10px rgba(0, 0, 0, 0.44), inset -4px -4px 10px rgba(255, 255, 255, 0.07)",
		clayPrimaryButton: `0 10px 22px ${J(t, .34)}, inset -4px -4px 8px rgba(0, 0, 0, 0.28), inset 4px 4px 8px rgba(255, 255, 255, 0.24)`,
		clayInput: "inset 4px 4px 10px rgba(0, 0, 0, 0.42), inset -4px -4px 10px rgba(255, 255, 255, 0.06)"
	} : {
		canvas: "#EEF2FA",
		backdrop: [`radial-gradient(at 14% 14%, ${J(t, .1)} 0px, transparent 52%)`, `radial-gradient(at 86% 84%, ${J(n, .1)} 0px, transparent 52%)`].join(", "),
		surface: "#FFFFFF",
		surfaceSoft: "#F5F8FF",
		border: "rgba(255, 255, 255, 0.92)",
		claySm: "0 8px 18px rgba(15, 23, 42, 0.09), inset -4px -4px 8px rgba(148, 163, 184, 0.28), inset 4px 4px 8px rgba(255, 255, 255, 0.96)",
		clayMd: "0 16px 32px rgba(15, 23, 42, 0.11), inset -6px -6px 14px rgba(148, 163, 184, 0.30), inset 6px 6px 14px rgba(255, 255, 255, 0.96)",
		clayLg: "0 24px 48px rgba(15, 23, 42, 0.14), inset -8px -8px 18px rgba(148, 163, 184, 0.34), inset 8px 8px 18px rgba(255, 255, 255, 0.98)",
		clayPressed: "0 4px 10px rgba(15, 23, 42, 0.08), inset 4px 4px 10px rgba(148, 163, 184, 0.34), inset -4px -4px 10px rgba(255, 255, 255, 0.88)",
		clayPrimaryButton: `0 10px 22px ${J(t, .32)}, inset -4px -4px 8px rgba(0, 0, 0, 0.18), inset 4px 4px 8px rgba(255, 255, 255, 0.38)`,
		clayInput: "inset 4px 4px 10px rgba(148, 163, 184, 0.26), inset -4px -4px 10px rgba(255, 255, 255, 0.94)"
	};
}
// src/theme/glass.ts
function ho(e, t, n) {
	return e === "dark" ? {
		canvas: "#090E1A",
		backdrop: [
			`radial-gradient(at 15% 15%, ${J(t, .24)} 0px, transparent 52%)`,
			`radial-gradient(at 85% 20%, ${J(n, .2)} 0px, transparent 50%)`,
			`radial-gradient(at 50% 90%, ${J(t, .14)} 0px, transparent 55%)`
		].join(", "),
		surface: "rgba(17, 24, 39, 0.62)",
		surfaceElevated: "rgba(24, 33, 52, 0.78)",
		surfaceSubtle: "rgba(17, 24, 39, 0.42)",
		border: "rgba(255, 255, 255, 0.14)",
		borderSubtle: "rgba(255, 255, 255, 0.08)",
		blur: "blur(16px) saturate(180%)",
		blurStrong: "blur(24px) saturate(200%)",
		shadowSm: "0 4px 20px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
		shadowMd: "0 10px 36px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
		shadowLg: "0 20px 56px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.15)"
	} : {
		canvas: "#EEF4FB",
		backdrop: [
			`radial-gradient(at 12% 12%, ${J(t, .18)} 0px, transparent 52%)`,
			`radial-gradient(at 88% 18%, ${J(n, .16)} 0px, transparent 50%)`,
			`radial-gradient(at 55% 92%, ${J(t, .11)} 0px, transparent 55%)`
		].join(", "),
		surface: "rgba(255, 255, 255, 0.68)",
		surfaceElevated: "rgba(255, 255, 255, 0.80)",
		surfaceSubtle: "rgba(255, 255, 255, 0.46)",
		border: "rgba(255, 255, 255, 0.64)",
		borderSubtle: "rgba(15, 23, 42, 0.08)",
		blur: "blur(16px) saturate(180%)",
		blurStrong: "blur(24px) saturate(200%)",
		shadowSm: "0 4px 16px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.78)",
		shadowMd: "0 8px 32px rgba(15, 23, 42, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.82)",
		shadowLg: "0 18px 48px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.88)"
	};
}
// src/theme/liquidGlass.ts
function go(e, t, n) {
	return e === "dark" ? {
		canvas: "#060913",
		backdrop: [
			`radial-gradient(at 10% 12%, ${J(t, .34)} 0px, transparent 50%)`,
			`radial-gradient(at 88% 14%, ${J(n, .3)} 0px, transparent 48%)`,
			`radial-gradient(at 72% 85%, ${J(t, .22)} 0px, transparent 52%)`,
			`radial-gradient(at 20% 88%, ${J(n, .16)} 0px, transparent 50%)`
		].join(", "),
		surface: "rgba(22, 30, 48, 0.44)",
		surfaceElevated: "rgba(30, 41, 66, 0.58)",
		surfaceSubtle: "rgba(255, 255, 255, 0.06)",
		sheen: "linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 48%, rgba(255, 255, 255, 0.09) 100%)",
		sheenElevated: "linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.12) 100%)",
		border: "rgba(255, 255, 255, 0.22)",
		borderSubtle: "rgba(255, 255, 255, 0.10)",
		blur: "blur(24px) saturate(210%)",
		blurStrong: "blur(32px) saturate(225%)",
		shadowSm: "0 6px 20px rgba(0, 0, 0, 0.30), inset 0 1.5px 1px rgba(255, 255, 255, 0.26), inset 0 -1px 1px rgba(255, 255, 255, 0.06)",
		shadowMd: "0 14px 40px rgba(0, 0, 0, 0.38), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.28), inset 0 -1.5px 1px rgba(255, 255, 255, 0.07)",
		shadowLg: "0 24px 64px rgba(0, 0, 0, 0.52), inset 0 2px 1.5px rgba(255, 255, 255, 0.32), inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.08)",
		pillShadow: "0 4px 16px rgba(0, 0, 0, 0.26), inset 0 1.5px 1px rgba(255, 255, 255, 0.32)"
	} : {
		canvas: "#E9F1FB",
		backdrop: [
			`radial-gradient(at 10% 10%, ${J(t, .26)} 0px, transparent 50%)`,
			`radial-gradient(at 88% 16%, ${J(n, .24)} 0px, transparent 48%)`,
			`radial-gradient(at 70% 88%, ${J(t, .16)} 0px, transparent 52%)`,
			`radial-gradient(at 18% 85%, ${J(n, .14)} 0px, transparent 48%)`
		].join(", "),
		surface: "rgba(255, 255, 255, 0.44)",
		surfaceElevated: "rgba(255, 255, 255, 0.62)",
		surfaceSubtle: "rgba(255, 255, 255, 0.30)",
		sheen: "linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.16) 52%, rgba(255, 255, 255, 0.36) 100%)",
		sheenElevated: "linear-gradient(135deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.24) 52%, rgba(255, 255, 255, 0.46) 100%)",
		border: "rgba(255, 255, 255, 0.74)",
		borderSubtle: "rgba(15, 23, 42, 0.09)",
		blur: "blur(24px) saturate(210%)",
		blurStrong: "blur(32px) saturate(225%)",
		shadowSm: "0 6px 20px rgba(15, 23, 42, 0.07), inset 0 1.5px 1px rgba(255, 255, 255, 0.92), inset 0 -1px 1px rgba(255, 255, 255, 0.35)",
		shadowMd: "0 12px 36px rgba(15, 23, 42, 0.10), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.95), inset 0 -1.5px 1px rgba(255, 255, 255, 0.42)",
		shadowLg: "0 22px 56px rgba(15, 23, 42, 0.15), inset 0 2px 1.5px rgba(255, 255, 255, 0.96), inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.46)",
		pillShadow: "0 4px 14px rgba(15, 23, 42, 0.08), inset 0 1.5px 1px rgba(255, 255, 255, 0.95)"
	};
}
// src/theme/neumorphic.ts
var _o = {
	surface: "#E8EEF5",
	highlight: "rgba(255, 255, 255, 0.88)",
	shadow: "rgba(163, 177, 198, 0.60)",
	border: "rgba(255, 255, 255, 0.48)",
	raisedSm: "-4px -4px 9px rgba(255, 255, 255, 0.88), 4px 4px 9px rgba(163, 177, 198, 0.54)",
	raisedMd: "-7px -7px 16px rgba(255, 255, 255, 0.90), 7px 7px 16px rgba(163, 177, 198, 0.58)",
	raisedLg: "-10px -10px 24px rgba(255, 255, 255, 0.92), 10px 10px 24px rgba(163, 177, 198, 0.64)",
	inset: "inset -4px -4px 9px rgba(255, 255, 255, 0.86), inset 4px 4px 9px rgba(163, 177, 198, 0.56)",
	insetSm: "inset -2px -2px 5px rgba(255, 255, 255, 0.85), inset 2px 2px 5px rgba(163, 177, 198, 0.52)"
}, vo = {
	surface: "#1E232D",
	highlight: "rgba(255, 255, 255, 0.06)",
	shadow: "rgba(8, 10, 15, 0.76)",
	border: "rgba(255, 255, 255, 0.05)",
	raisedSm: "-4px -4px 9px rgba(255, 255, 255, 0.05), 4px 4px 9px rgba(8, 10, 15, 0.68)",
	raisedMd: "-7px -7px 16px rgba(255, 255, 255, 0.055), 7px 7px 16px rgba(8, 10, 15, 0.74)",
	raisedLg: "-10px -10px 24px rgba(255, 255, 255, 0.06), 10px 10px 24px rgba(8, 10, 15, 0.82)",
	inset: "inset -4px -4px 9px rgba(255, 255, 255, 0.045), inset 4px 4px 9px rgba(8, 10, 15, 0.74)",
	insetSm: "inset -2px -2px 5px rgba(255, 255, 255, 0.045), inset 2px 2px 5px rgba(8, 10, 15, 0.68)"
};
function yo(e) {
	return e === "dark" ? vo : _o;
}
// src/theme/presets.ts
function bo(e) {
	return e;
}
var xo = {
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
}, So = {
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
function Co(e, t, n, r) {
	let a = t ? e.sheen : "none", o = t ? e.sheenElevated : "none", s = t ? e.pillShadow : e.shadowSm, c = t ? 24 : Math.max(16, n.base + 6), l = t ? i.spacing.radii.pill : Math.max(14, n.base + 2), u = t ? i.spacing.radii.pill : Math.max(10, n.base - 2), d = t ? 16 : Math.max(12, n.base);
	return {
		MuiPaper: {
			styleOverrides: { root: {
				backgroundImage: a,
				backgroundColor: e.surface,
				backdropFilter: e.blur,
				WebkitBackdropFilter: e.blur,
				border: `1px solid ${e.border}`,
				boxShadow: e.shadowSm
			} },
			variants: [{
				props: { variant: "outlined" },
				style: {
					border: `1px solid ${e.border}`,
					boxShadow: e.shadowSm
				}
			}]
		},
		MuiCard: { styleOverrides: { root: {
			borderRadius: c,
			backgroundColor: e.surface,
			backgroundImage: a,
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur,
			border: `1px solid ${e.border}`,
			boxShadow: e.shadowMd
		} } },
		MuiButton: {
			defaultProps: { disableElevation: !0 },
			styleOverrides: {
				root: {
					borderRadius: t ? i.spacing.radii.pill : n.button,
					paddingInline: i.spacing.scale[5],
					transition: t ? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, background-color 180ms ease" : "box-shadow 150ms ease, transform 150ms ease, background-color 150ms ease",
					...t ? {
						"&:hover": { transform: "scale(1.015)" },
						"&:active": { transform: "scale(0.98)" }
					} : {}
				},
				contained: { boxShadow: `0 4px 14px ${J(r, .28)}, inset 0 1px 0 rgba(255, 255, 255, 0.35)` },
				outlined: {
					backgroundColor: e.surfaceSubtle,
					backgroundImage: a,
					backdropFilter: e.blur,
					WebkitBackdropFilter: e.blur,
					border: `1px solid ${e.border}`,
					boxShadow: s,
					"&:hover": {
						backgroundColor: e.surfaceElevated,
						border: `1px solid ${e.border}`
					}
				}
			}
		},
		MuiOutlinedInput: { styleOverrides: { root: {
			borderRadius: d,
			backgroundColor: e.surfaceSubtle,
			backgroundImage: a,
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur,
			"& .MuiOutlinedInput-notchedOutline": { borderColor: e.border },
			"&:hover .MuiOutlinedInput-notchedOutline": { borderColor: J(r, .45) },
			"&.Mui-focused": {
				backgroundColor: e.surfaceElevated,
				boxShadow: `0 0 0 2px ${J(r, .2)}`
			}
		} } },
		MuiFormControl: { styleOverrides: { root: {
			"& .MuiPickersOutlinedInput-root": {
				borderRadius: d,
				backgroundColor: e.surfaceSubtle,
				backdropFilter: e.blur,
				WebkitBackdropFilter: e.blur
			},
			"& .MuiPickersOutlinedInput-notchedOutline": { borderColor: e.border }
		} } },
		MuiChip: { styleOverrides: { root: {
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur,
			borderColor: e.border,
			...t ? { boxShadow: s } : {}
		} } },
		MuiToggleButtonGroup: { styleOverrides: { root: {
			backgroundColor: e.surfaceSubtle,
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur,
			padding: 4,
			gap: 4,
			borderRadius: l,
			border: `1px solid ${e.border}`
		} } },
		MuiToggleButton: { styleOverrides: { root: {
			border: "none",
			borderRadius: `${u}px !important`,
			"&.Mui-selected": {
				backgroundColor: e.surfaceElevated,
				backgroundImage: o,
				boxShadow: s,
				"&:hover": { backgroundColor: e.surfaceElevated }
			}
		} } },
		MuiTabs: { styleOverrides: {
			root: {
				backgroundColor: e.surfaceSubtle,
				backdropFilter: e.blur,
				WebkitBackdropFilter: e.blur,
				borderRadius: l,
				border: `1px solid ${e.border}`,
				padding: 4,
				minHeight: 42,
				borderBottom: "none"
			},
			indicator: { display: "none" }
		} },
		MuiTab: { styleOverrides: { root: {
			minHeight: 34,
			borderRadius: u,
			textTransform: "none",
			fontWeight: 500,
			"&.Mui-selected": {
				backgroundColor: e.surfaceElevated,
				backgroundImage: o,
				boxShadow: s,
				fontWeight: 600
			}
		} } },
		MuiAccordion: { styleOverrides: { root: {
			borderRadius: `${Math.max(16, n.base + 4)}px !important`,
			backgroundColor: e.surface,
			backgroundImage: a,
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur,
			border: `1px solid ${e.border}`,
			boxShadow: e.shadowSm,
			"&::before": { display: "none" }
		} } },
		MuiDialog: { styleOverrides: { paper: {
			borderRadius: c,
			backgroundColor: e.surfaceElevated,
			backgroundImage: o,
			backdropFilter: e.blurStrong,
			WebkitBackdropFilter: e.blurStrong,
			boxShadow: e.shadowLg,
			border: `1px solid ${e.border}`
		} } },
		MuiPopover: { styleOverrides: { paper: {
			borderRadius: t ? 20 : Math.max(14, n.base + 4),
			backgroundColor: e.surfaceElevated,
			backgroundImage: o,
			backdropFilter: e.blurStrong,
			WebkitBackdropFilter: e.blurStrong,
			boxShadow: e.shadowLg,
			border: `1px solid ${e.border}`
		} } },
		MuiAppBar: { styleOverrides: { root: {
			backgroundColor: e.surface,
			backgroundImage: a,
			backdropFilter: e.blurStrong,
			WebkitBackdropFilter: e.blurStrong,
			boxShadow: e.shadowSm,
			borderBottom: `1px solid ${e.border}`
		} } },
		MuiAlert: { styleOverrides: { outlined: {
			backgroundColor: e.surface,
			backgroundImage: a,
			backdropFilter: e.blur,
			WebkitBackdropFilter: e.blur
		} } }
	};
}
function wo(e, t) {
	return {
		MuiPaper: {
			styleOverrides: { root: {
				backgroundImage: "none",
				backgroundColor: e.surface,
				border: `1px solid ${e.border}`,
				boxShadow: e.claySm
			} },
			variants: [{
				props: { variant: "outlined" },
				style: {
					border: `1px solid ${e.border}`,
					boxShadow: e.claySm
				}
			}]
		},
		MuiCard: { styleOverrides: { root: {
			borderRadius: 26,
			backgroundColor: e.surface,
			border: `1px solid ${e.border}`,
			boxShadow: e.clayMd,
			backgroundImage: "none"
		} } },
		MuiButton: {
			defaultProps: { disableElevation: !0 },
			styleOverrides: {
				root: {
					borderRadius: i.spacing.radii.pill,
					paddingInline: i.spacing.scale[6],
					transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 160ms ease, background-color 160ms ease",
					"&:hover": { transform: "translateY(-1px)" },
					"&:active": {
						transform: "translateY(1px) scale(0.98)",
						boxShadow: e.clayPressed
					}
				},
				contained: { boxShadow: e.clayPrimaryButton },
				outlined: {
					backgroundColor: e.surface,
					border: `1px solid ${e.border}`,
					boxShadow: e.claySm,
					"&:hover": {
						backgroundColor: e.surface,
						border: `1px solid ${e.border}`
					}
				}
			}
		},
		MuiOutlinedInput: { styleOverrides: { root: {
			borderRadius: 16,
			backgroundColor: e.surfaceSoft,
			boxShadow: e.clayInput,
			"& .MuiOutlinedInput-notchedOutline": { borderColor: e.border },
			"&:hover .MuiOutlinedInput-notchedOutline": { borderColor: J(t, .4) },
			"&.Mui-focused": {
				backgroundColor: e.surface,
				boxShadow: `${e.clayInput}, 0 0 0 2px ${J(t, .22)}`
			}
		} } },
		MuiFormControl: { styleOverrides: { root: {
			"& .MuiPickersOutlinedInput-root": {
				borderRadius: 16,
				backgroundColor: e.surfaceSoft,
				boxShadow: e.clayInput
			},
			"& .MuiPickersOutlinedInput-notchedOutline": { borderColor: e.border }
		} } },
		MuiChip: { styleOverrides: { root: {
			borderRadius: i.spacing.radii.pill,
			boxShadow: e.claySm,
			borderColor: e.border
		} } },
		MuiSwitch: { styleOverrides: {
			track: {
				backgroundColor: e.surfaceSoft,
				opacity: 1,
				boxShadow: e.clayInput
			},
			thumb: { boxShadow: e.claySm }
		} },
		MuiSlider: { styleOverrides: {
			rail: {
				backgroundColor: e.surfaceSoft,
				opacity: 1,
				boxShadow: e.clayInput
			},
			thumb: { boxShadow: e.claySm }
		} },
		MuiToggleButtonGroup: { styleOverrides: { root: {
			backgroundColor: e.surfaceSoft,
			boxShadow: e.clayInput,
			padding: 4,
			gap: 4,
			borderRadius: i.spacing.radii.pill,
			border: `1px solid ${e.border}`
		} } },
		MuiToggleButton: { styleOverrides: { root: {
			border: "none",
			borderRadius: `${i.spacing.radii.pill}px !important`,
			"&.Mui-selected": {
				backgroundColor: e.surface,
				boxShadow: e.claySm,
				"&:hover": { backgroundColor: e.surface }
			}
		} } },
		MuiTabs: { styleOverrides: {
			root: {
				backgroundColor: e.surfaceSoft,
				boxShadow: e.clayInput,
				borderRadius: i.spacing.radii.pill,
				border: `1px solid ${e.border}`,
				padding: 4,
				minHeight: 42,
				borderBottom: "none"
			},
			indicator: { display: "none" }
		} },
		MuiTab: { styleOverrides: { root: {
			minHeight: 34,
			borderRadius: i.spacing.radii.pill,
			textTransform: "none",
			fontWeight: 500,
			"&.Mui-selected": {
				backgroundColor: e.surface,
				boxShadow: e.claySm,
				fontWeight: 600
			}
		} } },
		MuiAccordion: { styleOverrides: { root: {
			borderRadius: "22px !important",
			backgroundColor: e.surface,
			border: `1px solid ${e.border}`,
			boxShadow: e.claySm,
			"&::before": { display: "none" }
		} } },
		MuiDialog: { styleOverrides: { paper: {
			borderRadius: 28,
			backgroundColor: e.surface,
			boxShadow: e.clayLg,
			border: `1px solid ${e.border}`
		} } },
		MuiPopover: { styleOverrides: { paper: {
			borderRadius: 22,
			backgroundColor: e.surface,
			boxShadow: e.clayLg,
			border: `1px solid ${e.border}`
		} } },
		MuiAppBar: { styleOverrides: { root: {
			backgroundColor: e.surface,
			boxShadow: e.claySm,
			borderBottom: `1px solid ${e.border}`,
			backgroundImage: "none"
		} } },
		MuiAlert: { styleOverrides: { outlined: {
			backgroundColor: e.surface,
			boxShadow: e.claySm,
			borderRadius: 18
		} } }
	};
}
function To(e) {
	let t = e ? i.colors.neutral[50] : i.colors.neutral[900];
	return { styleOverrides: { input: { "&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus, &:-webkit-autofill:active": {
		WebkitBoxShadow: "0 0 0 1000px transparent inset",
		boxShadow: "0 0 0 1000px transparent inset",
		WebkitTextFillColor: t,
		caretColor: t,
		transition: "background-color 999999s ease-in-out 0s, color 999999s ease-in-out 0s"
	} } } };
}
function Eo(e, t, n, r, a, o, s, c) {
	return e === "neumorphic" && a ? {
		MuiPaper: {
			styleOverrides: { root: {
				backgroundImage: "none",
				backgroundColor: a.surface,
				border: `1px solid ${a.border}`,
				boxShadow: a.raisedSm
			} },
			variants: [{
				props: { variant: "outlined" },
				style: {
					border: `1px solid ${a.border}`,
					boxShadow: a.raisedSm
				}
			}]
		},
		MuiCard: { styleOverrides: { root: {
			borderRadius: Math.max(16, n.base + 6),
			border: `1px solid ${a.border}`,
			boxShadow: a.raisedMd,
			backgroundImage: "none"
		} } },
		MuiButton: {
			defaultProps: { disableElevation: !0 },
			styleOverrides: {
				root: {
					borderRadius: n.button,
					paddingInline: i.spacing.scale[5],
					boxShadow: a.raisedSm,
					transition: "box-shadow 150ms ease, transform 150ms ease, background-color 150ms ease",
					"&:hover": { boxShadow: a.raisedMd },
					"&:active": {
						boxShadow: a.insetSm,
						transform: "scale(0.99)"
					}
				},
				outlined: {
					border: `1px solid ${a.border}`,
					backgroundColor: a.surface,
					"&:hover": {
						border: `1px solid ${a.border}`,
						backgroundColor: a.surface
					}
				},
				text: {
					boxShadow: "none",
					"&:hover": {
						boxShadow: a.insetSm,
						backgroundColor: "transparent"
					},
					"&:active": { boxShadow: a.inset }
				}
			}
		},
		MuiIconButton: { styleOverrides: { root: {
			transition: "box-shadow 150ms ease, background-color 150ms ease",
			"&:hover": {
				boxShadow: a.raisedSm,
				backgroundColor: "transparent"
			},
			"&:active": { boxShadow: a.insetSm }
		} } },
		MuiOutlinedInput: { styleOverrides: { root: {
			borderRadius: Math.max(12, n.base),
			backgroundColor: a.surface,
			boxShadow: a.inset,
			"& .MuiOutlinedInput-notchedOutline": { borderColor: a.border },
			"&:hover .MuiOutlinedInput-notchedOutline": { borderColor: a.border },
			"&.Mui-focused .MuiOutlinedInput-notchedOutline": {
				borderColor: J(r, .55),
				borderWidth: 1
			},
			"&.Mui-focused": { boxShadow: `${a.inset}, 0 0 0 2px ${J(r, .18)}` }
		} } },
		MuiFormControl: { styleOverrides: { root: {
			"& .MuiPickersOutlinedInput-root": {
				borderRadius: Math.max(12, n.base),
				backgroundColor: a.surface,
				boxShadow: a.inset
			},
			"& .MuiPickersOutlinedInput-notchedOutline": { borderColor: a.border }
		} } },
		MuiChip: { styleOverrides: { root: {
			boxShadow: a.raisedSm,
			borderColor: a.border
		} } },
		MuiSwitch: { styleOverrides: {
			track: {
				backgroundColor: a.surface,
				opacity: 1,
				boxShadow: a.insetSm,
				border: `1px solid ${a.border}`
			},
			thumb: { boxShadow: a.raisedSm }
		} },
		MuiSlider: { styleOverrides: {
			rail: {
				backgroundColor: a.surface,
				opacity: 1,
				boxShadow: a.insetSm
			},
			thumb: { boxShadow: a.raisedSm }
		} },
		MuiLinearProgress: { styleOverrides: { root: {
			backgroundColor: a.surface,
			boxShadow: a.insetSm
		} } },
		MuiToggleButtonGroup: { styleOverrides: { root: {
			backgroundColor: a.surface,
			boxShadow: a.insetSm,
			padding: 4,
			gap: 4,
			borderRadius: Math.max(14, n.base + 2),
			border: `1px solid ${a.border}`
		} } },
		MuiToggleButton: { styleOverrides: { root: {
			border: "none",
			borderRadius: `${Math.max(10, n.base - 2)}px !important`,
			"&.Mui-selected": {
				backgroundColor: a.surface,
				boxShadow: a.raisedSm,
				"&:hover": { backgroundColor: a.surface }
			}
		} } },
		MuiTabs: { styleOverrides: {
			root: {
				backgroundColor: a.surface,
				boxShadow: a.insetSm,
				borderRadius: Math.max(14, n.base + 2),
				padding: 4,
				minHeight: 42,
				borderBottom: "none"
			},
			indicator: { display: "none" }
		} },
		MuiTab: { styleOverrides: { root: {
			minHeight: 34,
			borderRadius: Math.max(10, n.base - 2),
			textTransform: "none",
			fontWeight: 500,
			"&.Mui-selected": {
				backgroundColor: a.surface,
				boxShadow: a.raisedSm,
				fontWeight: 600
			}
		} } },
		MuiAccordion: { styleOverrides: { root: {
			borderRadius: `${Math.max(14, n.base + 2)}px !important`,
			border: `1px solid ${a.border}`,
			boxShadow: a.raisedSm,
			"&::before": { display: "none" }
		} } },
		MuiDialog: { styleOverrides: { paper: {
			borderRadius: Math.max(18, n.base + 8),
			boxShadow: a.raisedLg,
			border: `1px solid ${a.border}`
		} } },
		MuiPopover: { styleOverrides: { paper: {
			borderRadius: Math.max(14, n.base + 4),
			boxShadow: a.raisedLg,
			border: `1px solid ${a.border}`
		} } },
		MuiAppBar: { styleOverrides: { root: {
			backgroundColor: a.surface,
			boxShadow: a.raisedSm,
			borderBottom: `1px solid ${a.border}`,
			backgroundImage: "none"
		} } },
		MuiAlert: { styleOverrides: { outlined: {
			backgroundColor: a.surface,
			boxShadow: a.raisedSm
		} } }
	} : e === "clay" && c ? wo(c, r) : e === "liquid-glass" && s ? Co(s, !0, n, r) : e === "glass" && o ? Co(o, !1, n, r) : {
		MuiButton: {
			defaultProps: { disableElevation: !0 },
			styleOverrides: { root: {
				borderRadius: n.button,
				paddingInline: i.spacing.scale[5]
			} }
		},
		MuiCard: { styleOverrides: { root: {
			borderRadius: n.base + 4,
			border: `1px solid ${t ? i.colors.neutral[800] : i.colors.neutral[200]}`,
			boxShadow: i.spacing.shadows.sm
		} } },
		MuiOutlinedInput: { styleOverrides: { root: { borderRadius: n.base } } }
	};
}
function Do(e = {}) {
	let { mode: t = "light", themeName: n = "ocean", themeConfig: r } = e, a = r ?? xo[n], o = e.surfaceStyle ?? a.surfaceStyle ?? "default", s = t === "dark", c = So[a.radius ?? "rounded"], l = { ...i.textVariants }, u = a.typography?.textVariants;
	if (u) for (let e of Object.keys(u)) {
		let t = u[e];
		t && (l[e] = {
			...l[e],
			...t
		});
	}
	let d = u ? {
		...i,
		textVariants: l
	} : i, f = a.fontFamily ?? a.typography?.fontFamily ?? i.typography.fontFamily.sans, p = s ? a.colors.primaryDarkMode ?? (n === "slate" ? i.colors.neutral[100] : a.colors.primary) : a.colors.primary, m = s && (a.colors.primaryDarkMode || n === "slate") ? i.colors.neutral[950] : a.colors.primaryContrast ?? "#FFFFFF", h = s ? a.colors.secondaryDarkMode ?? a.colors.secondary : a.colors.secondary, g = o === "neumorphic" ? yo(t) : void 0, _ = o === "glass" ? ho(t, p, h) : void 0, v = o === "liquid-glass" ? go(t, p, h) : void 0, y = o === "clay" ? mo(t, p, h) : void 0, b = _ ?? v, x = g ? g.surface : y ? y.canvas : b ? b.canvas : s ? a.colors.backgroundDark ?? i.colors.neutral[950] : a.colors.backgroundLight ?? i.colors.neutral[50], S = g ? g.surface : y ? y.surface : b ? b.surface : s ? a.colors.surfaceDark ?? i.colors.neutral[900] : a.colors.surfaceLight ?? i.colors.neutral[0];
	return Be({
		tokens: d,
		projectTheme: a,
		surfaceStyle: o,
		neumorphic: g,
		glass: _,
		liquidGlass: v,
		clay: y,
		spacing: i.spacing.unit,
		shape: { borderRadius: o === "default" ? c.base : o === "liquid-glass" || o === "clay" ? 22 : Math.max(12, c.base) },
		palette: {
			mode: t,
			primary: {
				main: p,
				dark: s ? p : a.colors.primaryHover ?? p,
				contrastText: m
			},
			secondary: {
				main: h,
				dark: s ? h : a.colors.secondaryHover ?? h,
				contrastText: s ? i.colors.neutral[950] : a.colors.secondaryContrast ?? "#FFFFFF"
			},
			success: { main: i.colors.semantic.success },
			warning: { main: i.colors.semantic.warning },
			error: { main: i.colors.semantic.error },
			info: { main: i.colors.semantic.info },
			background: {
				default: x,
				paper: S
			},
			text: {
				primary: s ? i.colors.neutral[50] : i.colors.neutral[900],
				secondary: s ? i.colors.neutral[400] : i.colors.neutral[600]
			},
			divider: g ? s ? "rgba(255, 255, 255, 0.08)" : "rgba(148, 163, 184, 0.28)" : b ? b.borderSubtle : s ? i.colors.neutral[800] : i.colors.neutral[200]
		},
		typography: {
			fontFamily: f,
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
			MuiInputBase: To(s),
			...Eo(o, s, c, p, g, _, v, y)
		}
	});
}
var Oo = Do({ mode: "light" }), ko = Do({ mode: "dark" }), Ao = Do({
	mode: "light",
	surfaceStyle: "neumorphic"
}), jo = Do({
	mode: "dark",
	surfaceStyle: "neumorphic"
}), Mo = Do({
	mode: "light",
	surfaceStyle: "glass"
}), No = Do({
	mode: "dark",
	surfaceStyle: "glass"
}), Po = Do({
	mode: "light",
	surfaceStyle: "liquid-glass"
}), Fo = Do({
	mode: "dark",
	surfaceStyle: "liquid-glass"
}), Io = Do({
	mode: "light",
	surfaceStyle: "clay"
}), Lo = Do({
	mode: "dark",
	surfaceStyle: "clay"
});
// src/theme/ThemeProvider.tsx
function Ro({ children: e, themeName: t = "ocean", themeConfig: n, mode: r = "light", surfaceStyle: i, enableCssBaseline: a = !1 }) {
	let c = y(() => Do({
		mode: r,
		themeName: t,
		themeConfig: n,
		surfaceStyle: i
	}), [
		r,
		t,
		n,
		i
	]), l = c.surfaceStyle === "liquid-glass" && c.liquidGlass ? c.liquidGlass.backdrop : c.surfaceStyle === "glass" && c.glass ? c.glass.backdrop : c.surfaceStyle === "clay" && c.clay ? c.clay.backdrop : void 0;
	return /* @__PURE__ */ o(ze, {
		theme: c,
		children: /* @__PURE__ */ s(kt, {
			dateAdapter: Dt,
			children: [a ? /* @__PURE__ */ o(Rn, {}) : null, /* @__PURE__ */ o(lo, { children: a ? /* @__PURE__ */ o(D, {
				sx: {
					minHeight: "100vh",
					display: "flex",
					flexDirection: "column",
					bgcolor: "background.default",
					backgroundImage: l,
					backgroundAttachment: l ? "fixed" : void 0,
					color: "text.primary"
				},
				children: e
			}) : e })]
		})
	});
}
// src/index.ts
var zo = "0.1.3";
export { Jn as Accordion, Yn as Alert, Cr as AttendanceTracker, wr as Autocomplete, Qn as Avatar, Dr as AvatarGroup, Ar as Badge, Hr as Banner, Br as BarChart, Ur as Breadcrumbs, tr as Button, Gr as Card, Kr as Checkbox, qr as CodeBlock, Yr as CommandPalette, ti as ConfirmDialog, ri as Container, di as DataTable, fi as DateInput, mi as DatePicker, vi as DateRangePicker, bi as Divider, xi as DonutChart, Ci as Drawer, wi as DropdownMenu, or as EmptyState, Ti as ErrorBoundary, oi as ErrorState, Ei as FileUpload, Di as FilterChips, Oi as Footer, Pi as FormSection, Ii as Grid, ji as Heading, Li as HeatmapChart, ar as Icon, zi as IconButton, Vi as Image, ra as ImageUpload, ia as Input, aa as KeyValueList, sa as LineChart, oa as Link, ca as List, si as LoadingOverlay, ua as MetricBreakdown, Xr as Modal, da as MultiSelect, fa as Navbar, pa as NotificationMenu, ma as NumberInput, ha as Pagination, ga as PasswordInput, va as Popover, Sa as ProductCard, ba as ProfileMenu, Ca as Progress, wa as QuantityStepper, Da as RadialGauge, Ta as RadioGroup, ka as Rating, sr as SearchInput, Ma as Section, Na as SegmentedControl, Pa as Select, Ra as Sidebar, cr as Skeleton, Ba as Slider, za as Sparkline, Ha as Spinner, ei as Stack, Ga as StatCard, Za as Stepper, Ni as Surface, Qa as Switch, $a as Tabs, eo as TagInput, Ai as Text, to as Textarea, Ro as ThemeProvider, no as TimeInput, io as Timeline, oo as Toast, lo as ToastProvider, fo as Tooltip, po as TreeView, zo as UI_COMPONENTS_VERSION, Lo as clayDarkTheme, Io as clayLightTheme, e as colorTokens, Do as createAppTheme, ko as darkTheme, Sr as defaultAttendanceTrackerLabels, $ as defaultDataTableLabels, ci as defaultDataTablePaginationLabels, ii as defaultErrorStateLabels, Wi as defaultImageUploadLabels, bo as defineProjectTheme, mo as getClayTokens, ho as getGlassTokens, go as getLiquidGlassTokens, yo as getNeumorphicTokens, No as glassDarkTheme, Mo as glassLightTheme, nr as iconRegistry, Oo as lightTheme, Fo as liquidGlassDarkTheme, Po as liquidGlassLightTheme, jo as neumorphicDarkTheme, Ao as neumorphicLightTheme, t as spacingTokens, n as textVariantTokens, xo as themePresets, i as tokens, r as typographyTokens, uo as useToast };

//# sourceMappingURL=index.js.map