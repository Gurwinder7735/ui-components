"use client";

import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import ErrorRounded from "@mui/icons-material/ErrorRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Step from "@mui/material/Step";
import StepButton from "@mui/material/StepButton";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import StepContent from "@mui/material/StepContent";
import type { StepIconProps } from "@mui/material/StepIcon";
import StepLabel from "@mui/material/StepLabel";
import MuiStepper from "@mui/material/Stepper";
import Typography from "@mui/material/Typography";
import { alpha, styled, useTheme, type SxProps, type Theme } from "@mui/material/styles";
import type { ReactNode } from "react";

export type StepStatus =
  | "pending"
  | "active"
  | "completed"
  | "success"
  | "error"
  | "warning"
  | "disabled";

export type StepperVariant = "default" | "dot" | "pills";
export type StepperSize = "sm" | "md" | "lg";

export interface StepItem {
  id?: string;
  label: string;
  description?: string;
  optional?: boolean | string;
  status?: StepStatus;
  errorMessage?: string;
  icon?: ReactNode;
  disabled?: boolean;
  completed?: boolean;
  content?: ReactNode;
}

export interface StepperProps {
  steps: StepItem[];
  activeStep: number;
  orientation?: "horizontal" | "vertical";
  variant?: StepperVariant;
  size?: StepperSize;
  alternativeLabel?: boolean;
  nonLinear?: boolean;
  disabled?: boolean;
  connectorVariant?: "solid" | "dashed";
  showStepContent?: boolean;
  onStepClick?: (index: number, step: StepItem) => void;
  sx?: SxProps<Theme>;
}

interface ResolvedStepState {
  isDisabled: boolean;
  isError: boolean;
  isWarning: boolean;
  isSuccess: boolean;
  isCompleted: boolean;
  isActive: boolean;
  isClickable: boolean;
}

const sizeMap: Record<
  StepperSize,
  { badge: number; icon: number; dot: number; fontSize: string }
> = {
  sm: { badge: 22, icon: 15, dot: 10, fontSize: "0.75rem" },
  md: { badge: 28, icon: 18, dot: 12, fontSize: "0.82rem" },
  lg: { badge: 34, icon: 20, dot: 14, fontSize: "0.9rem" },
};

function resolveStepState(
  step: StepItem,
  idx: number,
  activeStep: number,
  stepperDisabled: boolean,
  nonLinear: boolean,
  hasClickHandler: boolean,
): ResolvedStepState {
  const isDisabled = Boolean(
    stepperDisabled || step.disabled || step.status === "disabled",
  );
  const isError = !isDisabled && step.status === "error";
  const isWarning = !isDisabled && step.status === "warning";
  const isSuccess = !isDisabled && step.status === "success";
  const isCompleted =
    !isDisabled &&
    !isError &&
    !isWarning &&
    (isSuccess ||
      step.status === "completed" ||
      Boolean(step.completed) ||
      (idx < activeStep && step.status !== "pending" && step.status !== "active"));
  const isActive =
    !isDisabled && (step.status === "active" || idx === activeStep);
  const isClickable =
    hasClickHandler &&
    !isDisabled &&
    (nonLinear || isCompleted || isError || isWarning || idx <= activeStep);

  return {
    isDisabled,
    isError,
    isWarning,
    isSuccess,
    isCompleted,
    isActive,
    isClickable,
  };
}

const StyledConnector = styled(StepConnector, {
  shouldForwardProp: (prop) => prop !== "connectorVariant",
})<{ connectorVariant?: "solid" | "dashed" }>(
  ({ theme, connectorVariant }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
      top: 13,
    },
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.divider,
      borderTopStyle: connectorVariant === "dashed" ? "dashed" : "solid",
      borderLeftStyle: connectorVariant === "dashed" ? "dashed" : "solid",
    },
    [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
    [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  }),
);

interface StepBadgeProps {
  stepNumber: number;
  step: StepItem;
  state: ResolvedStepState;
  variant: "default" | "dot";
  size: StepperSize;
}

function StepBadge({
  stepNumber,
  step,
  state,
  variant,
  size,
}: StepBadgeProps) {
  const theme = useTheme();
  const dims = sizeMap[size];

  if (variant === "dot") {
    const dotColor = state.isDisabled
      ? theme.palette.action.disabled
      : state.isError
        ? theme.palette.error.main
        : state.isWarning
          ? theme.palette.warning.main
          : state.isSuccess
            ? theme.palette.success.main
            : state.isCompleted || state.isActive
              ? theme.palette.primary.main
              : theme.palette.text.disabled;

    return (
      <Box
        sx={{
          width: dims.badge,
          height: dims.badge,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: dims.dot,
            height: dims.dot,
            borderRadius: "50%",
            bgcolor: dotColor,
            boxShadow: state.isActive
              ? `0 0 0 4px ${alpha(dotColor, 0.2)}`
              : "none",
            transition: "all 150ms ease",
          }}
        />
      </Box>
    );
  }

  if (state.isError) {
    return (
      <ErrorRounded
        color="error"
        sx={{ fontSize: dims.badge }}
      />
    );
  }

  if (state.isWarning) {
    return (
      <WarningAmberRounded
        color="warning"
        sx={{ fontSize: dims.badge }}
      />
    );
  }

  if (state.isSuccess) {
    return (
      <CheckCircleRounded
        color="success"
        sx={{ fontSize: dims.badge }}
      />
    );
  }

  if (state.isCompleted) {
    return (
      <CheckCircleRounded
        color="primary"
        sx={{ fontSize: dims.badge }}
      />
    );
  }

  const bg = state.isDisabled
    ? theme.palette.action.disabledBackground
    : state.isActive
      ? theme.palette.primary.main
      : alpha(theme.palette.text.primary, 0.08);
  const fg = state.isDisabled
    ? theme.palette.action.disabled
    : state.isActive
      ? theme.palette.primary.contrastText
      : theme.palette.text.secondary;

  return (
    <Box
      sx={{
        width: dims.badge,
        height: dims.badge,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: bg,
        color: fg,
        fontWeight: 700,
        fontSize: dims.fontSize,
        boxShadow: state.isActive
          ? `0 0 0 3px ${alpha(theme.palette.primary.main, 0.18)}`
          : "none",
        transition: "all 150ms ease",
        "& svg": { fontSize: dims.icon },
      }}
    >
      {step.icon ?? stepNumber}
    </Box>
  );
}

function renderStepSubtitle(step: StepItem, state: ResolvedStepState) {
  const errorText = state.isError ? step.errorMessage ?? step.description : null;
  if (errorText) {
    return (
      <Typography variant="caption" color="error" sx={{ display: "block" }}>
        {errorText}
      </Typography>
    );
  }
  if (step.description) {
    return (
      <Typography
        variant="caption"
        color={state.isDisabled ? "text.disabled" : "text.secondary"}
        sx={{ display: "block" }}
      >
        {step.description}
      </Typography>
    );
  }
  return undefined;
}

/**
 * Multi-step progress indicator supporting horizontal/vertical layouts,
 * status states (success, error, warning, disabled), variants (default, dot, pills),
 * custom icons, clickable navigation, and step content panels.
 */
export function Stepper({
  steps,
  activeStep,
  orientation = "horizontal",
  variant = "default",
  size = "md",
  alternativeLabel = false,
  nonLinear = false,
  disabled = false,
  connectorVariant = "solid",
  showStepContent = true,
  onStepClick,
  sx,
}: StepperProps) {
  const theme = useTheme();
  const activeItem = steps[activeStep];

  if (variant === "pills") {
    return (
      <Box sx={sx}>
        <Box
          sx={{
            display: "flex",
            flexDirection: orientation === "vertical" ? "column" : "row",
            flexWrap: orientation === "vertical" ? "nowrap" : "wrap",
            gap: 1.25,
          }}
        >
          {steps.map((step, idx) => {
            const state = resolveStepState(
              step,
              idx,
              activeStep,
              disabled,
              nonLinear,
              Boolean(onStepClick),
            );
            const optionalLabel =
              typeof step.optional === "string"
                ? step.optional
                : step.optional
                  ? "Optional"
                  : null;

            const accentColor = state.isError
              ? theme.palette.error.main
              : state.isWarning
                ? theme.palette.warning.main
                : state.isSuccess
                  ? theme.palette.success.main
                  : state.isActive || state.isCompleted
                    ? theme.palette.primary.main
                    : theme.palette.divider;

            const bgTint = state.isDisabled
              ? theme.palette.action.disabledBackground
              : state.isError
                ? alpha(theme.palette.error.main, 0.06)
                : state.isWarning
                  ? alpha(theme.palette.warning.main, 0.07)
                  : state.isSuccess
                    ? alpha(theme.palette.success.main, 0.06)
                    : state.isActive
                      ? alpha(theme.palette.primary.main, 0.08)
                      : theme.palette.background.paper;

            return (
              <ButtonBase
                key={step.id ?? `${step.label}-${idx}`}
                disabled={!state.isClickable}
                aria-current={state.isActive ? "step" : undefined}
                aria-disabled={state.isDisabled || undefined}
                onClick={() => {
                  if (state.isClickable) {
                    onStepClick?.(idx, step);
                  }
                }}
                sx={{
                  flex: orientation === "horizontal" ? "1 1 180px" : "0 0 auto",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                  textAlign: "left",
                  gap: 1.25,
                  px: size === "sm" ? 1.25 : 1.75,
                  py: size === "sm" ? 1 : 1.25,
                  borderRadius: 2,
                  border: "1.5px solid",
                  borderColor:
                    state.isActive || state.isError || state.isWarning || state.isSuccess
                      ? accentColor
                      : "divider",
                  bgcolor: bgTint,
                  opacity: state.isDisabled ? 0.55 : 1,
                  cursor: state.isClickable ? "pointer" : "default",
                  transition: "border-color 150ms ease, background-color 150ms ease",
                  "&:hover": state.isClickable
                    ? { borderColor: accentColor }
                    : undefined,
                }}
              >
                <Box sx={{ pt: 0.15, flexShrink: 0 }}>
                  <StepBadge
                    stepNumber={idx + 1}
                    step={step}
                    state={state}
                    variant="default"
                    size={size}
                  />
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      flexWrap: "wrap",
                    }}
                  >
                    <Typography
                      variant={size === "sm" ? "caption" : "body2"}
                      sx={{
                        fontWeight: state.isActive ? 700 : 600,
                        color: state.isDisabled
                          ? "text.disabled"
                          : state.isError
                            ? "error.main"
                            : "text.primary",
                      }}
                    >
                      {step.label}
                    </Typography>
                    {optionalLabel ? (
                      <Chip
                        size="small"
                        label={optionalLabel}
                        variant="outlined"
                        sx={{ height: 18, fontSize: "0.65rem" }}
                      />
                    ) : null}
                  </Box>
                  {renderStepSubtitle(step, state)}
                </Box>
              </ButtonBase>
            );
          })}
        </Box>

        {showStepContent && activeItem?.content ? (
          <Box sx={{ mt: 2 }}>{activeItem.content}</Box>
        ) : null}
      </Box>
    );
  }

  return (
    <Box sx={sx}>
      <MuiStepper
        activeStep={activeStep}
        orientation={orientation}
        alternativeLabel={orientation === "horizontal" ? alternativeLabel : false}
        nonLinear={nonLinear}
        connector={<StyledConnector connectorVariant={connectorVariant} />}
      >
        {steps.map((step, idx) => {
          const state = resolveStepState(
            step,
            idx,
            activeStep,
            disabled,
            nonLinear,
            Boolean(onStepClick),
          );

          const optionalText =
            typeof step.optional === "string"
              ? step.optional
              : step.optional
                ? "Optional"
                : null;

          const subtitleNode = (
            <Box>
              {optionalText ? (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", fontStyle: "italic" }}
                >
                  {optionalText}
                </Typography>
              ) : null}
              {renderStepSubtitle(step, state)}
            </Box>
          );

          const hasSubline = Boolean(
            optionalText ||
              step.description ||
              (state.isError && step.errorMessage),
          );

          const StepIcon = (_props: StepIconProps) => (
            <StepBadge
              stepNumber={idx + 1}
              step={step}
              state={state}
              variant={variant === "dot" ? "dot" : "default"}
              size={size}
            />
          );

          const labelContent = (
            <StepLabel
              error={state.isError}
              optional={hasSubline ? subtitleNode : undefined}
              slots={{ stepIcon: StepIcon }}
              sx={{
                opacity: state.isDisabled ? 0.55 : 1,
                "& .MuiStepLabel-label": {
                  fontWeight: state.isActive ? 600 : 500,
                  color: state.isWarning
                    ? "warning.main"
                    : state.isSuccess
                      ? "success.main"
                      : undefined,
                },
              }}
            >
              {step.label}
            </StepLabel>
          );

          return (
            <Step
              key={step.id ?? `${step.label}-${idx}`}
              active={state.isActive}
              completed={state.isCompleted}
              disabled={state.isDisabled}
            >
              {state.isClickable ? (
                <StepButton
                  onClick={() => onStepClick?.(idx, step)}
                  sx={{ textAlign: "left" }}
                >
                  {labelContent}
                </StepButton>
              ) : (
                labelContent
              )}

              {orientation === "vertical" && showStepContent && step.content ? (
                <StepContent>{step.content}</StepContent>
              ) : null}
            </Step>
          );
        })}
      </MuiStepper>

      {orientation === "horizontal" && showStepContent && activeItem?.content ? (
        <Box sx={{ mt: 2 }}>{activeItem.content}</Box>
      ) : null}
    </Box>
  );
}
