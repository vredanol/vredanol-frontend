import { Slot as SlotPrimitive } from 'radix-ui';
import * as React from 'react';
import { cn } from '../../lib/utils';

const GAUGE_NAME = 'Gauge';
const INDICATOR_NAME = 'GaugeIndicator';
const TRACK_NAME = 'GaugeTrack';
const RANGE_NAME = 'GaugeRange';
const VALUE_TEXT_NAME = 'GaugeValueText';
const LABEL_NAME = 'GaugeLabel';

const DEFAULT_MAX = 100;
const DEFAULT_START_ANGLE = 0;
const DEFAULT_END_ANGLE = 360;

type GaugeState = 'indeterminate' | 'complete' | 'loading';

// Новое: Тип для определения "зоны" текущего значения
type GaugeTier = 'bad' | 'medium' | 'good' | null;

interface DivProps extends React.ComponentProps<'div'> {
  asChild?: boolean;
}

interface PathProps extends React.ComponentProps<'path'> {}

// --- Вспомогательные функции (без изменений) ---
function getGaugeState(
  value: number | undefined | null,
  maxValue: number
): GaugeState {
  return value == null
    ? 'indeterminate'
    : value === maxValue
      ? 'complete'
      : 'loading';
}
function getIsValidNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}
function getIsValidMaxNumber(max: unknown): max is number {
  return getIsValidNumber(max) && max > 0;
}
function getIsValidValueNumber(
  value: unknown,
  min: number,
  max: number
): value is number {
  return getIsValidNumber(value) && value <= max && value >= min;
}
function getDefaultValueText(value: number, min: number, max: number): string {
  const percentage = max === min ? 100 : ((value - min) / (max - min)) * 100;
  return Math.round(percentage).toString();
}
function getNormalizedAngle(angle: number) {
  return ((angle % 360) + 360) % 360;
}
function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}
function describeArc(
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const angleDiff = endAngle - startAngle;
  if (Math.abs(angleDiff) >= 360) {
    const start = polarToCartesian(x, y, radius, startAngle);
    const mid = polarToCartesian(x, y, radius, startAngle + 180);
    return [
      'M',
      start.x,
      start.y,
      'A',
      radius,
      radius,
      0,
      0,
      1,
      mid.x,
      mid.y,
      'A',
      radius,
      radius,
      0,
      0,
      1,
      start.x,
      start.y,
    ].join(' ');
  }
  const start = polarToCartesian(x, y, radius, startAngle);
  const end = polarToCartesian(x, y, radius, endAngle);
  const largeArcFlag = angleDiff <= 180 ? '0' : '1';
  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    1,
    end.x,
    end.y,
  ].join(' ');
}
// -----------------------------------------------

interface GaugeContextValue {
  value: number | null;
  valueText: string | undefined;
  max: number;
  min: number;
  state: GaugeState;
  radius: number;
  thickness: number;
  size: number;
  center: number;
  percentage: number | null;
  startAngle: number;
  endAngle: number;
  arcLength: number;
  arcCenterY: number;
  valueTextId?: string;
  labelId?: string;
  gradientIds: {
    green: string;
    yellow: string;
    red: string;
  };
  // Новое: Передаем текущую зону в контекст
  tier: GaugeTier;
}

const GaugeContext = React.createContext<GaugeContextValue | null>(null);

function useGaugeContext(consumerName: string) {
  const context = React.useContext(GaugeContext);
  if (!context) {
    throw new Error(
      `\`${consumerName}\` must be used within \`${GAUGE_NAME}\``
    );
  }
  return context;
}

interface GaugeProps extends DivProps {
  value?: number | null | undefined | false;
  getValueText?(value: number, min: number, max: number): string;
  min?: number;
  max?: number;
  size?: number;
  thickness?: number;
  startAngle?: number;
  endAngle?: number;
  badThreshold?: number;
  goodThreshold?: number;
  invert?: boolean;
  aboveBad?: boolean;
}

function Gauge(props: GaugeProps) {
  const {
    value: valueProp = null,
    getValueText = getDefaultValueText,
    min: minProp = 0,
    max: maxProp,
    size = 120,
    thickness = 5,
    startAngle = DEFAULT_START_ANGLE,
    endAngle = DEFAULT_END_ANGLE,
    badThreshold = 0.33,
    goodThreshold = 0.66,
    invert = false,
    aboveBad = false,
    asChild,
    className,
    ...rootProps
  } = props;

  const rawMax = getIsValidMaxNumber(maxProp) ? maxProp : DEFAULT_MAX;
  const min = getIsValidNumber(minProp) ? minProp : 0;
  const max = rawMax <= min ? min + 1 : rawMax;

  const value = getIsValidValueNumber(valueProp, min, max)
    ? valueProp
    : getIsValidNumber(valueProp) && valueProp > max
      ? max
      : getIsValidNumber(valueProp) && valueProp < min
        ? min
        : null;

  const valueText = getIsValidNumber(value)
    ? getValueText(value, min, max)
    : undefined;
  const state = getGaugeState(value, max);
  const radius = Math.max(0, (size - thickness) / 2);
  const center = size / 2;
  const angleDiff = Math.abs(endAngle - startAngle);
  const arcLength = (Math.min(angleDiff, 360) / 360) * (2 * Math.PI * radius);

  const percentage = getIsValidNumber(value)
    ? max === min
      ? 1
      : (value - min) / (max - min)
    : null;

  // НОВОЕ: Вычисляем текущую зону на основе пропсов порогов
  const tier: GaugeTier = React.useMemo(() => {
    if (percentage === null) return null;

    const truePercentage = getIsValidNumber(valueProp)
      ? max === min
        ? 1
        : (valueProp - min) / (max - min)
      : percentage;

    if (invert) {
      if (truePercentage < badThreshold) return 'good';
      if (truePercentage < goodThreshold) return 'medium';

      if (aboveBad && truePercentage > 1) {
        const overflow = truePercentage - 1;
        if (overflow > 1 - badThreshold) return 'good';
        if (overflow > 1 - goodThreshold) return 'medium';
      }
      return 'bad';
    }

    if (truePercentage < badThreshold) return 'bad';
    if (truePercentage < goodThreshold) return 'medium';

    if (aboveBad && truePercentage > 1) {
      const overflow = truePercentage - 1;
      if (overflow > 1 - badThreshold) return 'bad';
      if (overflow > 1 - goodThreshold) return 'medium';
    }

    return 'good';
  }, [
    percentage,
    valueProp,
    min,
    max,
    badThreshold,
    goodThreshold,
    invert,
    aboveBad,
  ]);

  const angleDiffDeg = Math.abs(endAngle - startAngle);
  const isFullCircle = angleDiffDeg >= 360;
  let arcCenterY = center;
  if (!isFullCircle) {
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const startY = center - radius * Math.cos(startRad);
    const endY = center - radius * Math.cos(endRad);
    let minY = Math.min(startY, endY);
    let maxY = Math.max(startY, endY);
    const normStart = getNormalizedAngle(startAngle);
    const normEnd = getNormalizedAngle(endAngle);
    const includesTop =
      normStart > normEnd
        ? normStart <= 270 || normEnd >= 270
        : normStart <= 270 && normEnd >= 270;
    const includesBottom =
      normStart > normEnd
        ? normStart <= 90 || normEnd >= 90
        : normStart <= 90 && normEnd >= 90;
    if (includesTop) minY = Math.min(minY, center - radius);
    if (includesBottom) maxY = Math.max(maxY, center + radius);
    arcCenterY = (minY + maxY) / 2;
  }

  const labelId = React.useId();
  const valueTextId = React.useId();
  const uniqueId = React.useId();
  const gradientIds = React.useMemo(
    () => ({
      green: `gauge-grad-green-${uniqueId}`,
      yellow: `gauge-grad-yellow-${uniqueId}`,
      red: `gauge-grad-red-${uniqueId}`,
    }),
    [uniqueId]
  );

  const contextValue = React.useMemo<GaugeContextValue>(
    () => ({
      value,
      valueText,
      max,
      min,
      state,
      radius,
      thickness,
      size,
      center,
      percentage,
      startAngle,
      endAngle,
      arcLength,
      arcCenterY,
      valueTextId,
      labelId,
      gradientIds,
      tier,
    }),
    [
      value,
      valueText,
      max,
      min,
      state,
      radius,
      thickness,
      size,
      center,
      percentage,
      startAngle,
      endAngle,
      arcLength,
      arcCenterY,
      valueTextId,
      labelId,
      gradientIds,
      tier,
    ]
  );

  const RootPrimitive = asChild ? SlotPrimitive.Slot : 'div';

  return (
    <GaugeContext.Provider value={contextValue}>
      <RootPrimitive
        role="meter"
        aria-describedby={valueText ? valueTextId : undefined}
        aria-labelledby={labelId}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={getIsValidNumber(value) ? value : undefined}
        aria-valuetext={valueText}
        data-state={state}
        {...rootProps}
        className={cn(
          'relative inline-flex w-fit flex-col items-center justify-center',
          className
        )}
      />
    </GaugeContext.Provider>
  );
}

function GaugeIndicator(props: React.ComponentProps<'svg'>) {
  const { className, ...indicatorProps } = props;
  const { size, state, gradientIds } = useGaugeContext(INDICATOR_NAME);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${size} ${size}`}
      data-state={state}
      width={size}
      height={size}
      {...indicatorProps}
      className={cn('transform', className)}>
      <defs>
        <linearGradient
          id={gradientIds.green}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%">
          <stop offset="7%" stopColor="#24b23e" />
          <stop offset="46%" stopColor="#88e66b" />
          <stop offset="100%" stopColor="#c1e169" />
        </linearGradient>
        <linearGradient
          id={gradientIds.yellow}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%">
          <stop offset="7%" stopColor="#c1e169" />
          <stop offset="46%" stopColor="#e1df69" />
          <stop offset="100%" stopColor="#ffbd60" />
        </linearGradient>
        <linearGradient id={gradientIds.red} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="7%" stopColor="#b22424" />
          <stop offset="46%" stopColor="#e66b6b" />
          <stop offset="100%" stopColor="#e7e18b" />
        </linearGradient>
      </defs>
      {props.children}
    </svg>
  );
}

function GaugeTrack(props: PathProps) {
  const { className, ...trackProps } = props;
  const { center, radius, startAngle, endAngle, thickness, state } =
    useGaugeContext(TRACK_NAME);
  const pathData = describeArc(center, center, radius, startAngle, endAngle);

  return (
    <path
      data-state={state}
      d={pathData}
      fill="none"
      stroke="currentColor"
      strokeWidth={thickness}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      {...trackProps}
      className={cn('text-muted/10', className)}
    />
  );
}

function GaugeRange(props: PathProps) {
  const { className, ...rangeProps } = props;
  const {
    center,
    radius,
    startAngle,
    endAngle,
    value,
    state,
    thickness,
    arcLength,
    percentage,
    gradientIds,
    tier,
  } = useGaugeContext(RANGE_NAME);

  const pathData = describeArc(center, center, radius, startAngle, endAngle);
  const strokeDasharray = arcLength;
  const strokeDashoffset =
    state === 'indeterminate'
      ? 0
      : percentage !== null
        ? arcLength - percentage * arcLength
        : arcLength;

  // НОВОЕ: Используем вычисленный tier для выбора градиента
  let currentGradientId = gradientIds.green; // 'good' по умолчанию
  if (tier === 'bad') currentGradientId = gradientIds.red;
  else if (tier === 'medium') currentGradientId = gradientIds.yellow;

  const isLoading = state === 'indeterminate';

  return (
    <path
      data-state={state}
      data-value={value ?? undefined}
      d={pathData}
      fill="none"
      stroke={isLoading ? 'currentColor' : `url(#${currentGradientId})`}
      strokeWidth={thickness}
      strokeLinecap="round"
      strokeDasharray={strokeDasharray}
      strokeDashoffset={strokeDashoffset}
      vectorEffect="non-scaling-stroke"
      {...rangeProps}
      className={cn(
        'transition-[stroke-dashoffset] duration-700 ease-out',
        { 'text-muted/40 animate-pulse': isLoading },
        className
      )}
    />
  );
}

function GaugeValueText(props: DivProps) {
  const { asChild, className, children, style, ...valueTextProps } = props;
  const { valueTextId, state, arcCenterY, valueText, tier } =
    useGaugeContext(VALUE_TEXT_NAME);

  const ValueTextPrimitive = asChild ? SlotPrimitive.Slot : 'div';

  // НОВОЕ: Применяем Tailwind-классы цвета текста на основе зоны (tier)
  const textColorClass =
    tier === 'bad'
      ? 'text-destructive'
      : tier === 'medium'
        ? 'text-mistake'
        : 'text-primary'; // для 'good' и null (indeterminate)

  return (
    <ValueTextPrimitive
      id={valueTextId}
      data-state={state}
      {...valueTextProps}
      style={{
        top: `${arcCenterY}px`,
        ...style,
      }}
      className={cn(
        'absolute right-0 left-0 flex -translate-y-1/2 items-center justify-center text-2xl font-bold',
        textColorClass, // Динамический цвет
        className
      )}>
      {children ?? valueText}
    </ValueTextPrimitive>
  );
}

function GaugeLabel(props: DivProps) {
  const { asChild, className, ...labelProps } = props;
  const { labelId, state } = useGaugeContext(LABEL_NAME);
  const LabelPrimitive = asChild ? SlotPrimitive.Slot : 'div';

  return (
    <LabelPrimitive
      id={labelId}
      data-state={state}
      {...labelProps}
      className={cn(
        'text-muted mt-2.5 text-center text-base font-semibold',
        className
      )}
    />
  );
}

function GaugeCombined(props: GaugeProps) {
  return (
    <Gauge {...props}>
      <GaugeIndicator>
        <GaugeTrack />
        <GaugeRange />
      </GaugeIndicator>
      <GaugeValueText />
    </Gauge>
  );
}

export {
  Gauge,
  GaugeCombined,
  GaugeIndicator,
  GaugeLabel,
  type GaugeProps,
  GaugeRange,
  GaugeTrack,
  GaugeValueText,
};
