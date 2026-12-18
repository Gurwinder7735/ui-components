import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { createAppTheme, ThemeProvider } from "./index";

describe("Theme Surface Styles (Neumorphic & Glass)", () => {
  it("builds light and dark neumorphic themes with dual-shadow tokens", () => {
    const lightNeu = createAppTheme({ mode: "light", surfaceStyle: "neumorphic" });
    const darkNeu = createAppTheme({ mode: "dark", surfaceStyle: "neumorphic" });

    expect(lightNeu.surfaceStyle).toBe("neumorphic");
    expect(lightNeu.palette.background.default).toBe("#E8EEF5");
    expect(lightNeu.palette.background.paper).toBe("#E8EEF5");
    expect(lightNeu.neumorphic?.raisedMd).toContain("rgba");

    expect(darkNeu.surfaceStyle).toBe("neumorphic");
    expect(darkNeu.palette.background.default).toBe("#1E232D");
    expect(darkNeu.palette.background.paper).toBe("#1E232D");
    expect(darkNeu.neumorphic?.inset).toContain("inset");
  });

  it("builds light and dark glassmorphism themes with blur and backdrop tokens", () => {
    const lightGlass = createAppTheme({
      mode: "light",
      themeName: "violet",
      surfaceStyle: "glass",
    });
    const darkGlass = createAppTheme({
      mode: "dark",
      themeName: "ocean",
      surfaceStyle: "glass",
    });

    expect(lightGlass.surfaceStyle).toBe("glass");
    expect(lightGlass.glass?.blur).toContain("blur(");
    expect(lightGlass.glass?.backdrop).toContain("radial-gradient");

    expect(darkGlass.surfaceStyle).toBe("glass");
    expect(darkGlass.palette.background.default).toBe("#090E1A");
    expect(darkGlass.glass?.surface).toContain("rgba");
  });

  it("builds light and dark liquid-glass themes with sheen and optical pill tokens", () => {
    const lightLiquid = createAppTheme({
      mode: "light",
      themeName: "sunset",
      surfaceStyle: "liquid-glass",
    });
    const darkLiquid = createAppTheme({
      mode: "dark",
      themeName: "ocean",
      surfaceStyle: "liquid-glass",
    });

    expect(lightLiquid.surfaceStyle).toBe("liquid-glass");
    expect(lightLiquid.liquidGlass?.sheen).toContain("linear-gradient");
    expect(lightLiquid.liquidGlass?.blur).toContain("24px");

    expect(darkLiquid.surfaceStyle).toBe("liquid-glass");
    expect(darkLiquid.palette.background.default).toBe("#060913");
    expect(darkLiquid.liquidGlass?.pillShadow).toContain("inset");
  });

  it("builds light and dark claymorphism themes with 3D clay shadow tokens", () => {
    const lightClay = createAppTheme({
      mode: "light",
      themeName: "sunset",
      surfaceStyle: "clay",
    });
    const darkClay = createAppTheme({
      mode: "dark",
      themeName: "ocean",
      surfaceStyle: "clay",
    });

    expect(lightClay.surfaceStyle).toBe("clay");
    expect(lightClay.clay?.clayMd).toContain("inset");
    expect(lightClay.palette.background.default).toBe("#EEF2FA");

    expect(darkClay.surfaceStyle).toBe("clay");
    expect(darkClay.palette.background.default).toBe("#141824");
    expect(darkClay.clay?.clayPrimaryButton).toContain("inset");
  });

  it("renders components cleanly inside ThemeProvider with neumorphic and glass surfaceStyles", () => {
    render(
      <>
        <ThemeProvider themeName="ocean" mode="light" surfaceStyle="neumorphic" enableCssBaseline>
          <Card title="Soft Card">
            <Input label="Email" defaultValue="ada@example.com" />
            <Button variant="primary">Submit Soft</Button>
          </Card>
        </ThemeProvider>
        <ThemeProvider themeName="emerald" mode="dark" surfaceStyle="glass" enableCssBaseline>
          <Card title="Glass Card">
            <Input label="Workspace" defaultValue="Frosted Labs" />
            <Button variant="outlined">Submit Glass</Button>
          </Card>
        </ThemeProvider>
        <ThemeProvider themeName="ocean" mode="dark" surfaceStyle="liquid-glass" enableCssBaseline>
          <Card title="Liquid Card">
            <Input label="Node" defaultValue="Optical Edge" />
            <Button variant="primary">Submit Liquid</Button>
          </Card>
        </ThemeProvider>
        <ThemeProvider themeName="sunset" mode="light" surfaceStyle="clay" enableCssBaseline>
          <Card title="Clay Card">
            <Input label="Team" defaultValue="Playful Studio" />
            <Button variant="primary">Submit Clay</Button>
          </Card>
        </ThemeProvider>
      </>,
    );

    expect(screen.getByText("Soft Card")).toBeInTheDocument();
    expect(screen.getByText("Glass Card")).toBeInTheDocument();
    expect(screen.getByText("Liquid Card")).toBeInTheDocument();
    expect(screen.getByText("Clay Card")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Frosted Labs")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit Liquid" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit Clay" })).toBeInTheDocument();
  });
});
