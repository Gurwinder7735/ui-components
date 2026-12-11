import { colorTokens, type ColorTokens } from "./colors";
import { spacingTokens, type SpacingTokens } from "./spacing";
import {
  textVariantTokens,
  typographyTokens,
  type TypographyTokens,
} from "./typography";

export { colorTokens, type ColorTokens } from "./colors";
export { spacingTokens, type SpacingTokens } from "./spacing";
export {
  textVariantTokens,
  typographyTokens,
  type HeadingVariant,
  type TextVariant,
  type TextVariantSpec,
  type TypographyTokens,
} from "./typography";

export interface DesignTokens {
  colors: ColorTokens;
  typography: TypographyTokens;
  textVariants: typeof textVariantTokens;
  spacing: SpacingTokens;
}

export const tokens: DesignTokens = {
  colors: colorTokens,
  typography: typographyTokens,
  textVariants: textVariantTokens,
  spacing: spacingTokens,
};
