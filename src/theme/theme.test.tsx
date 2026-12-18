import { screen } from "@testing-library/react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { createAppTheme, ThemeProvider } from "./index";

describe("Theme & Neumorphic Surface Style", () => {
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

  it("renders components cleanly inside ThemeProvider with surfaceStyle='neumorphic'", () => {
    render(
      <ThemeProvider themeName="ocean" mode="light" surfaceStyle="neumorphic" enableCssBaseline>
        <Card title="Soft Card">
          <Input label="Email" defaultValue="ada@example.com" />
          <Button variant="primary">Submit</Button>
        </Card>
      </ThemeProvider>,
    );

    expect(screen.getByText("Soft Card")).toBeInTheDocument();
    expect(screen.getByDisplayValue("ada@example.com")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });
});
