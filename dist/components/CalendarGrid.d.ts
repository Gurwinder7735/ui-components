export interface CalendarGridProps {
    year: number;
    month: number;
    weekStartsOn?: 0 | 1;
    locale?: string;
    selectedDate?: string;
    rangeStart?: string;
    rangeEnd?: string;
    hoverDate?: string;
    minDate?: string;
    maxDate?: string;
    disabledDates?: Set<string>;
    showPrevArrow?: boolean;
    showNextArrow?: boolean;
    onPrevMonth?: () => void;
    onNextMonth?: () => void;
    onSelectDate: (dateKey: string) => void;
    onHoverDate?: (dateKey: string | null) => void;
}
/**
 * Reusable MUI month calendar grid supporting single-date and range selection.
 */
export declare function CalendarGrid({ year, month, weekStartsOn, locale, selectedDate, rangeStart, rangeEnd, hoverDate, minDate, maxDate, disabledDates, showPrevArrow, showNextArrow, onPrevMonth, onNextMonth, onSelectDate, onHoverDate, }: CalendarGridProps): import("react").JSX.Element;
//# sourceMappingURL=CalendarGrid.d.ts.map