"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { ErrorState } from "./ErrorState";

export interface ErrorBoundaryProps {
  children: ReactNode;
  title?: string;
  message?: string;
  showDetails?: boolean;
  fallback?: ReactNode;
  onReset?: () => void;
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Runtime React error boundary that isolates crashes and renders a resilient fallback.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  private handleReset = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render() {
    const { error } = this.state;
    const {
      children,
      title = "Unexpected application error",
      message = "This section failed to render. You can reset it without losing the rest of the page.",
      showDetails = true,
      fallback,
    } = this.props;

    if (error) {
      if (fallback) return fallback;

      const details = showDetails
        ? [error.name, error.message, error.stack].filter(Boolean).join("\n")
        : undefined;

      return (
        <ErrorState
          variant="server"
          title={title}
          message={message}
          technicalDetails={details}
          retryLabel="Reload Section"
          onRetry={this.handleReset}
        />
      );
    }

    return children;
  }
}
