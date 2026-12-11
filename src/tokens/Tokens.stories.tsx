import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { tokens } from "./index";

function TokenShowcase() {
  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          Brand &amp; Semantic Colors
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 2,
          }}
        >
          {Object.entries({
            ...tokens.colors.brand,
            ...tokens.colors.semantic,
          }).map(([name, value]) => (
            <Box
              key={name}
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box sx={{ height: 56, backgroundColor: value }} />
              <Box sx={{ p: 1.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          Neutral Palette
        </Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1.5 }}>
          {Object.entries(tokens.colors.neutral).map(([step, value]) => (
            <Box
              key={step}
              sx={{
                width: 96,
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box sx={{ height: 40, backgroundColor: value }} />
              <Box sx={{ p: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 600, display: "block" }}>
                  {step}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          Spacing &amp; Radii
        </Typography>
        <Stack spacing={1}>
          {Object.entries(tokens.spacing.scale).map(([key, px]) => (
            <Stack
              key={key}
              direction="row"
              spacing={2}
              sx={{ alignItems: "center" }}
            >
              <Typography variant="caption" sx={{ width: 64 }}>
                space-{key} ({px})
              </Typography>
              <Box
                sx={{
                  height: 14,
                  width: px,
                  backgroundColor: "primary.main",
                  borderRadius: 1,
                }}
              />
            </Stack>
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}

const meta = {
  title: "Design System/Tokens",
  component: TokenShowcase,
  tags: ["autodocs"],
} satisfies Meta<typeof TokenShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
