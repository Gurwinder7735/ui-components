import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BarChart } from "./BarChart";
import { DonutChart } from "./DonutChart";
import { HeatmapChart } from "./HeatmapChart";
import { LineChart } from "./LineChart";
import { MetricBreakdown } from "./MetricBreakdown";
import { RadialGauge } from "./RadialGauge";
import { Sparkline } from "./Sparkline";
import { StatCard } from "./StatCard";
import { renderWithTheme } from "../test/renderWithTheme";

describe("Statistics & Chart Components", () => {
  it("renders Sparkline and enhanced StatCard", () => {
    renderWithTheme(
      <StatCard
        label="Revenue"
        value="$48,200"
        change="+18%"
        changeTone="positive"
        sparkline={[10, 20, 35, 48]}
        progress={80}
        progressLabel="Target"
      />,
    );

    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("$48,200")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Revenue trend" })).toBeInTheDocument();
    expect(screen.getByText("80%")).toBeInTheDocument();
  });

  it("toggles series visibility via BarChart and LineChart legends", () => {
    renderWithTheme(
      <>
        <BarChart
          title="Sales Bar"
          categories={["Jan", "Feb"]}
          series={[
            { name: "Online", data: [100, 140] },
            { name: "Retail", data: [60, 80] },
          ]}
        />
        <LineChart
          title="Traffic Line"
          categories={["W1", "W2"]}
          series={[
            { name: "Organic", data: [200, 300] },
            { name: "Paid", data: [90, 120] },
          ]}
        />
      </>,
    );

    const onlineToggle = screen.getByRole("button", { name: /Online/i });
    expect(onlineToggle).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(onlineToggle);
    expect(onlineToggle).toHaveAttribute("aria-pressed", "false");

    const paidToggle = screen.getByRole("button", { name: /Paid/i });
    fireEvent.click(paidToggle);
    expect(paidToggle).toHaveAttribute("aria-pressed", "false");
  });

  it("renders DonutChart, RadialGauge, MetricBreakdown, and HeatmapChart", () => {
    renderWithTheme(
      <>
        <DonutChart
          title="Plan Mix"
          centerLabel="Total"
          data={[
            { label: "Pro", value: 75 },
            { label: "Free", value: 25 },
          ]}
        />
        <RadialGauge label="Health" value={86} framed />
        <MetricBreakdown
          title="Channels"
          items={[
            { label: "Search", value: 60 },
            { label: "Direct", value: 40 },
          ]}
        />
        <HeatmapChart
          title="Activity"
          xLabels={["9am", "10am"]}
          yLabels={["Mon", "Tue"]}
          data={[
            { x: "9am", y: "Mon", value: 5 },
            { x: "10am", y: "Tue", value: 12 },
          ]}
        />
        <Sparkline data={[1, 4, 2, 8]} ariaLabel="Inline spark" />
      </>,
    );

    expect(screen.getByText("Plan Mix")).toBeInTheDocument();
    expect(screen.getByText("86%")).toBeInTheDocument();
    expect(screen.getByText("60.0%")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Activity" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Inline spark" })).toBeInTheDocument();
  });
});
