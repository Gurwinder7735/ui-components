import type { Preview } from "@storybook/react-vite";
import {
  ThemeProvider,
  type ThemeMode,
  type ThemePresetName,
  type ThemeSurfaceStyle,
} from "../src/theme";

const preview: Preview = {
  globalTypes: {
    themeName: {
      description: "Project Theme Preset",
      toolbar: {
        title: "Preset",
        icon: "paintbrush",
        items: [
          { value: "ocean", title: "Ocean (Blue)" },
          { value: "emerald", title: "Emerald (Green)" },
          { value: "sunset", title: "Sunset (Orange/Rose)" },
          { value: "violet", title: "Violet (Purple)" },
          { value: "slate", title: "Slate (Minimal)" },
        ],
        dynamicTitle: true,
      },
    },
    themeMode: {
      description: "Color Mode",
      toolbar: {
        title: "Mode",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
    surfaceStyle: {
      description: "Surface Style",
      toolbar: {
        title: "Surface",
        icon: "component",
        items: [
          { value: "default", title: "Default (Clean)" },
          { value: "neumorphic", title: "Neumorphic (Soft UI)" },
          { value: "glass", title: "Glassmorphic (Frosted)" },
          { value: "liquid-glass", title: "Liquid Glass (Optical)" },
          { value: "clay", title: "Claymorphic (3D Clay)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    themeName: "ocean",
    themeMode: "light",
    surfaceStyle: "default",
  },
  decorators: [
    (Story, context) => {
      const themeName =
        (context.globals.themeName as ThemePresetName) ?? "ocean";
      const mode = (context.globals.themeMode as ThemeMode) ?? "light";
      const surfaceStyle =
        (context.globals.surfaceStyle as ThemeSurfaceStyle) ?? "default";

      return (
        <ThemeProvider
          themeName={themeName}
          mode={mode}
          surfaceStyle={surfaceStyle}
          enableCssBaseline
        >
          <div style={{ padding: "1.5rem" }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
