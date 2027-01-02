import { useRef } from 'react';
import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import styles from '@/shared/ui/selection.module.css';

function findNextEnabledIndex(
  items: readonly { isDisabled?: boolean }[],
  startIndex: number,
  step: 1 | -1,
): number {
  const length = items.length;
  for (let offset = 1; offset <= length; offset += 1) {
    const candidateIndex = (startIndex + step * offset + length) % length;
    if (!items[candidateIndex]?.isDisabled) {
      return candidateIndex;
    }
  }
  return startIndex;
}

function resolveArrowNextIndex(
  key: string,
  currentIndex: number,
  items: readonly { isDisabled?: boolean }[],
): number | null {
  if (key === 'ArrowRight' || key === 'ArrowDown') {
    return findNextEnabledIndex(items, currentIndex, 1);
  }
  if (key === 'ArrowLeft' || key === 'ArrowUp') {
    return findNextEnabledIndex(items, currentIndex, -1);
  }
  if (key === 'Home') {
    return findNextEnabledIndex(items, items.length - 1, 1);
  }
  if (key === 'End') {
    return findNextEnabledIndex(items, 0, -1);
  }
  return null;
}

export interface SelectionTabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isSelected?: boolean; // true: 탭, 선택 / false: 탭, 기본
  count?: number | string;
  children: ReactNode;
}

// 단일 탭 버튼
export function SelectionTab({
  type = 'button',
  isSelected = false,
  count,
  className,
  children,
  ...props
}: SelectionTabProps) {
  const composedClassName = [
    styles.root,
    styles.control,
    styles.tab,
    isSelected ? styles.tabSelected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      role="tab"
      aria-selected={isSelected}
      className={composedClassName}
      {...props}
    >
      <span>{children}</span>
      {count !== undefined ? <span className={styles.tabCount}>{count}</span> : null}
    </button>
  );
}

export interface SelectionTabItem<T extends string = string> {
  value: T;
  label: ReactNode;
  count?: number | string;
  isDisabled?: boolean;
}

export interface SelectionTabListProps<T extends string = string> {
  items: readonly SelectionTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

// 탭 목록 (키보드·클릭으로 탭 전환)
export function SelectionTabList<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: SelectionTabListProps<T>) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextIndex = resolveArrowNextIndex(event.key, index, items);
    if (nextIndex === null) {
      return;
    }
    const nextItem = items[nextIndex];
    if (!nextItem || nextItem.isDisabled) {
      return;
    }
    event.preventDefault();
    onChange(nextItem.value);
    tabRefs.current[nextIndex]?.focus();
  };

  const composedClassName = [styles.root, styles.tabList, className].filter(Boolean).join(' ');
  const selectedIndex = items.findIndex((item) => item.value === value && !item.isDisabled);
  const focusableIndex =
    selectedIndex !== -1 ? selectedIndex : items.findIndex((item) => !item.isDisabled);

  return (
    <div role="tablist" aria-label={ariaLabel} className={composedClassName}>
      {items.map((item, index) => {
        const isSelected = item.value === value;
        return (
          <button
            key={item.value}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={index === focusableIndex ? 0 : -1}
            disabled={item.isDisabled}
            className={[styles.control, styles.tab, isSelected ? styles.tabSelected : '']
              .filter(Boolean)
              .join(' ')}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className={styles.tabCount}>{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export type SegmentedControlSize = 'default' | 'top';

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: ReactNode;
  isDisabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: SegmentedControlSize; // default: 선택 바(64px), top: 선택 바 상단(54px)
  ariaLabel: string;
  className?: string;
}

// 선택 바 (2개 이상 옵션 전환 버튼)
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  size = 'default',
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextIndex = resolveArrowNextIndex(event.key, index, options);
    if (nextIndex === null) {
      return;
    }
    const nextOption = options[nextIndex];
    if (!nextOption || nextOption.isDisabled) {
      return;
    }
    event.preventDefault();
    onChange(nextOption.value);
    optionRefs.current[nextIndex]?.focus();
  };

  const composedClassName = [
    styles.root,
    styles.segmented,
    size === 'top' ? styles.segmentedTop : styles.segmentedDefault,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const selectedIndex = options.findIndex((option) => option.value === value && !option.isDisabled);
  const focusableIndex =
    selectedIndex !== -1 ? selectedIndex : options.findIndex((option) => !option.isDisabled);

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={composedClassName}>
      {options.map((option, index) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              optionRefs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={index === focusableIndex ? 0 : -1}
            disabled={option.isDisabled}
            className={[
              styles.control,
              styles.segmentedOption,
              isSelected ? styles.segmentedOptionSelected : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
