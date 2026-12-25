import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../theme";
import { ProductCard } from "./ProductCard";
import { QuantityStepper } from "./QuantityStepper";

describe("Storefront UI primitives", () => {
  it("increments and decrements QuantityStepper within bounds", () => {
    const onChange = vi.fn();
    render(
      <ThemeProvider>
        <QuantityStepper value={2} min={1} max={3} onChange={onChange} />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /decrease quantity/i }));
    expect(onChange).toHaveBeenCalledWith(1);

    fireEvent.click(screen.getByRole("button", { name: /increase quantity/i }));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("renders ProductCard details and triggers Add to Bag without invoking card open", () => {
    const onOpen = vi.fn();
    const onAdd = vi.fn();

    render(
      <ThemeProvider>
        <ProductCard
          title="Maharani Kundan Jhumka"
          subtitle="Earrings"
          priceLabel="₹1,104"
          originalPriceLabel="₹1,299"
          discountBadge="15% OFF"
          tagLabel="Bestseller"
          onOpen={onOpen}
          onAddToCart={onAdd}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText("Maharani Kundan Jhumka")).toBeInTheDocument();
    expect(screen.getByText("15% OFF")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /add to bag/i }));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onOpen).not.toHaveBeenCalled();
  });
});
