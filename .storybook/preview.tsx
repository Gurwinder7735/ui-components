import type { Preview } from "@storybook/react-vite";
import {
  ThemeProvider,
  type ThemeMode,
  type ThemePresetName,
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
  },
  initialGlobals: {
    themeName: "ocean",
    themeMode: "light",
  },
  decorators: [
    (Story, context) => {
      const themeName =
        (context.globals.themeName as ThemePresetName) ?? "ocean";
      const mode = (context.globals.themeMode as ThemeMode) ?? "light";

      return (
        <ThemeProvider themeName={themeName} mode={mode} enableCssBaseline>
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
