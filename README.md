# `@workspace/ui-components`

Encapsulated, minimal-prop Material UI design system with configurable project themes, tree-shakeable icons, and Storybook documentation.

> **AI Agents & Component Lookup:** See [`COMPONENTS.md`](./COMPONENTS.md) for the complete book-style index of all 83 components, props, defaults, "when to use / vs" rules, icons, tokens, and composition recipes.

## Install in Any React / Next.js / Vite Project

```bash
# Install via SSH (works for both private and public GitHub repos)
npm install git+ssh://git@github.com:Gurwinder7735/ui-components.git

# Or GitHub shorthand (for public repos)
npm install github:Gurwinder7735/ui-components

# Or pin to a specific version tag
npm install git+ssh://git@github.com:Gurwinder7735/ui-components.git#v0.1.0
```

Make sure required peer dependencies are present in the consuming app:

```bash
npm install react react-dom @mui/material @mui/icons-material @mui/x-charts @mui/x-date-pickers @mui/x-tree-view dayjs react-image-crop @emotion/react @emotion/styled
```

To pull future updates in a consumer project:

```bash
npm update @workspace/ui-components
```

## Quick Usage

```tsx
import {
  ThemeProvider,
  Button,
  Card,
  Heading,
  Text,
} from "@workspace/ui-components";

export function App() {
  return (
    <ThemeProvider themeName="slate" mode="light" enableCssBaseline>
      <Card title="Welcome" subtitle="Design System">
        <Heading variant="h2">Minimal-prop UI</Heading>
        <Text variant="body-sm" tone="muted">
          Change themeName to switch project palettes globally.
        </Text>
        <Button variant="primary">Get Started</Button>
      </Card>
    </ThemeProvider>
  );
}
```

## Tree-Shakeable Icons

```tsx
import { DashboardIcon, ShoppingBagIcon } from "@workspace/ui-components/icons";
```
