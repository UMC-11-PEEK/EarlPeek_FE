import { useState } from 'react';
import type { ButtonHTMLAttributes, CSSProperties, InputHTMLAttributes } from 'react';
import { CheckIcon, PlusIcon } from '@/shared/ui/button-icons';
import styles from '@/shared/ui/selection.module.css';

export interface SelectionCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked'
> {
  isChecked?: boolean; // true: 체크, 선택 / false: 체크, 기본
  defaultIsChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  label?: string;
}

// 원형 체크 버튼
export function SelectionCheckbox({
  isChecked,
  defaultIsChecked = false,
  onCheckedChange,
  onChange,
  label,
  disabled,
  className,
  'aria-label': ariaLabel,
  ...props
}: SelectionCheckboxProps) {
  const [internalIsChecked, setInternalIsChecked] = useState(defaultIsChecked);
  const isControlled = isChecked !== undefined;
  const currentIsChecked = isControlled ? isChecked : internalIsChecked;

  const wrapperClassName = [
    styles.root,
    styles.checkboxWrapper,
    disabled ? styles.checkboxWrapperDisabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={wrapperClassName}>
      <input
        type="checkbox"
        className={styles.checkboxInput}
        checked={currentIsChecked}
        disabled={disabled}
        aria-label={label ? undefined : (ariaLabel ?? '선택')}
        onChange={(event) => {
          const nextIsChecked = event.target.checked;
          if (!isControlled) {
            setInternalIsChecked(nextIsChecked);
          }
          onCheckedChange?.(nextIsChecked);
          onChange?.(event);
        }}
        {...props}
      />
      <span className={styles.checkboxVisual} aria-hidden="true">
        {currentIsChecked ? <CheckIcon width={16} height={16} /> : null}
      </span>
      {label ? <span className={styles.checkboxLabel}>{label}</span> : null}
    </label>
  );
}

export interface ToggleSwitchProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'onChange'
> {
  isChecked?: boolean; // true: 스위치, 켜짐 / false: 꺼짐
  defaultIsChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
}

// 켜짐·꺼짐 스위치 버튼
export function ToggleSwitch({
  type = 'button',
  isChecked,
  defaultIsChecked = false,
  onCheckedChange,
  onClick,
  disabled,
  className,
  'aria-label': ariaLabel,
  ...props
}: ToggleSwitchProps) {
  const [internalIsChecked, setInternalIsChecked] = useState(defaultIsChecked);
  const isControlled = isChecked !== undefined;
  const currentIsChecked = isControlled ? isChecked : internalIsChecked;

  const composedClassName = [
    styles.root,
    styles.control,
    styles.switch,
    currentIsChecked ? styles.switchChecked : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      role="switch"
      aria-checked={currentIsChecked}
      aria-label={ariaLabel ?? '스위치'}
      disabled={disabled}
      className={composedClassName}
      onClick={(event) => {
        const nextIsChecked = !currentIsChecked;
        if (!isControlled) {
          setInternalIsChecked(nextIsChecked);
        }
        onCheckedChange?.(nextIsChecked);
        onClick?.(event);
      }}
      {...props}
    >
      <span className={styles.switchThumb} aria-hidden="true" />
    </button>
  );
}

export interface ColorSwatchButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  color: string;
  isSelected?: boolean; // true: 색, 선택 (2px #303038 테두리) / false: 비선택
  label?: string;
}

// 색상 선택 버튼
export function ColorSwatchButton({
  type = 'button',
  color,
  isSelected = false,
  label,
  className,
  title,
  'aria-label': ariaLabel,
  ...props
}: ColorSwatchButtonProps) {
  const resolvedLabel = ariaLabel ?? label ?? `${color} 색상 선택`;
  const composedClassName = [
    styles.root,
    styles.control,
    styles.colorCircle,
    isSelected ? styles.colorSwatchSelected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      aria-pressed={isSelected}
      aria-label={resolvedLabel}
      title={title ?? resolvedLabel}
      className={composedClassName}
      {...props}
    >
      <span
        className={styles.colorSwatchDot}
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
    </button>
  );
}

export type ColorAddButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

// 색 추가 버튼 (+)
export function ColorAddButton({
  type = 'button',
  className,
  title,
  'aria-label': ariaLabel,
  ...props
}: ColorAddButtonProps) {
  const resolvedLabel = ariaLabel ?? '색 추가';
  const composedClassName = [
    styles.root,
    styles.control,
    styles.colorCircle,
    styles.colorAdd,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      aria-label={resolvedLabel}
      title={title ?? resolvedLabel}
      className={composedClassName}
      {...props}
    >
      <PlusIcon width={18} height={18} />
    </button>
  );
}

export interface SelectionSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
> {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

// 범위 값 조절 슬라이더
export function SelectionSlider({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 28,
  onValueChange,
  onChange,
  className,
  style,
  'aria-label': ariaLabel,
  ...props
}: SelectionSliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const clampedValue = Math.min(max, Math.max(min, currentValue));
  const range = max - min;
  const percent = range > 0 ? ((clampedValue - min) / range) * 100 : 0;

  const sliderStyle = {
    ...style,
    '--sel-slider-percent': `${percent}%`,
  } as CSSProperties;

  const composedClassName = [styles.root, styles.slider, className].filter(Boolean).join(' ');

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={clampedValue}
      aria-label={ariaLabel ?? '슬라이더'}
      className={composedClassName}
      style={sliderStyle}
      onChange={(event) => {
        const nextValue = Number(event.target.value);
        if (!isControlled) {
          setInternalValue(nextValue);
        }
        onValueChange?.(nextValue);
        onChange?.(event);
      }}
      {...props}
    />
  );
}
