"use client";

import Box from "@mui/material/Box";
import type { ComponentType } from "react";
import {
  AddIcon,
  BellIcon,
  CalendarIcon,
  CartIcon,
  ChartIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClockIcon,
  CloseIcon,
  ColumnsIcon,
  CopyIcon,
  DashboardIcon,
  DeleteIcon,
  DownloadIcon,
  EditIcon,
  ErrorIcon,
  EyeIcon,
  EyeOffIcon,
  FilterIcon,
  HeartIcon,
  HomeIcon,
  InfoIcon,
  InventoryIcon,
  LayersIcon,
  LineChartIcon,
  LockIcon,
  LogoutIcon,
  MenuIcon,
  MoonIcon,
  MoreVerticalIcon,
  OfferIcon,
  OrdersIcon,
  PaletteIcon,
  PieChartIcon,
  RefreshIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SparkleIcon,
  StarIcon,
  StorefrontIcon,
  SuccessIcon,
  SunIcon,
  TagIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
  WarningIcon,
} from "../icons";

export const iconRegistry = {
  add: AddIcon,
  bell: BellIcon,
  calendar: CalendarIcon,
  cart: CartIcon,
  chart: ChartIcon,
  check: CheckIcon,
  "chevron-down": ChevronDownIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-up": ChevronUpIcon,
  clock: ClockIcon,
  close: CloseIcon,
  columns: ColumnsIcon,
  copy: CopyIcon,
  dashboard: DashboardIcon,
  delete: DeleteIcon,
  download: DownloadIcon,
  edit: EditIcon,
  error: ErrorIcon,
  eye: EyeIcon,
  "eye-off": EyeOffIcon,
  filter: FilterIcon,
  heart: HeartIcon,
  home: HomeIcon,
  info: InfoIcon,
  inventory: InventoryIcon,
  layers: LayersIcon,
  "line-chart": LineChartIcon,
  lock: LockIcon,
  logout: LogoutIcon,
  menu: MenuIcon,
  moon: MoonIcon,
  "more-vertical": MoreVerticalIcon,
  offer: OfferIcon,
  orders: OrdersIcon,
  palette: PaletteIcon,
  "pie-chart": PieChartIcon,
  refresh: RefreshIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  shield: ShieldIcon,
  "shopping-bag": ShoppingBagIcon,
  sparkle: SparkleIcon,
  star: StarIcon,
  storefront: StorefrontIcon,
  success: SuccessIcon,
  sun: SunIcon,
  tag: TagIcon,
  "trending-down": TrendingDownIcon,
  "trending-up": TrendingUpIcon,
  upload: UploadIcon,
  user: UserIcon,
  users: UsersIcon,
  warning: WarningIcon,
} as const;

export type IconName = keyof typeof iconRegistry;
export type IconSize = "xs" | "sm" | "md" | "lg";
export type IconTone =
  | "inherit"
  | "default"
  | "muted"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error";

export interface IconProps {
  name?: IconName;
  icon?: ComponentType<{ sx?: object }>;
  size?: IconSize;
  tone?: IconTone;
  label?: string;
}

const sizeMap: Record<IconSize, number> = {
  xs: 14,
  sm: 18,
  md: 20,
  lg: 26,
};

const toneMap: Record<IconTone, string> = {
  inherit: "inherit",
  default: "text.primary",
  muted: "text.secondary",
  primary: "primary.main",
  secondary: "secondary.main",
  success: "success.main",
  warning: "warning.main",
  error: "error.main",
};

/**
 * Encapsulated MUI icon wrapper supporting curated string names or tree-shaken icon components.
 */
export function Icon({
  name,
  icon,
  size = "md",
  tone = "inherit",
  label,
}: IconProps) {
  const IconComponent = icon ?? (name ? iconRegistry[name] : null);
  if (!IconComponent) return null;

  return (
    <Box
      component="span"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: toneMap[tone],
        lineHeight: 0,
        flexShrink: 0,
      }}
    >
      <IconComponent sx={{ fontSize: sizeMap[size] }} />
    </Box>
  );
}
