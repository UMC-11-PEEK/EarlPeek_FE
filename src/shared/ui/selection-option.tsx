import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import styles from '@/shared/ui/selection.module.css';

export interface SelectionChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isSelected?: boolean; // true: 칩, 선택 / false: 칩, 기본
  children: ReactNode;
}

// 선택 칩 버튼
export function SelectionChip({
  type = 'button',
  isSelected = false,
  className,
  children,
  ...props
}: SelectionChipProps) {
  const composedClassName = [
    styles.root,
    styles.control,
    styles.chip,
    isSelected ? styles.chipSelected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} aria-pressed={isSelected} className={composedClassName} {...props}>
      {children}
    </button>
  );
}

export type FontOptionStyle = 'gothic' | 'serif';

export interface FontOptionCardProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  label: string;
  previewText?: string;
  fontStyle?: FontOptionStyle; // gothic: 고딕, serif: 명조
  isSelected?: boolean; // true: 글꼴 카드, 선택 / false: 글꼴 카드, 기본
}

// 글꼴 선택 카드 버튼
export function FontOptionCard({
  type = 'button',
  label,
  previewText = 'Aa',
  fontStyle = 'gothic',
  isSelected = false,
  className,
  ...props
}: FontOptionCardProps) {
  const composedClassName = [
    styles.root,
    styles.control,
    styles.fontCard,
    isSelected ? styles.fontCardSelected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const previewClassName = [
    styles.fontPreview,
    fontStyle === 'serif' ? styles.fontPreviewSerif : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} aria-pressed={isSelected} className={composedClassName} {...props}>
      <span className={previewClassName} aria-hidden="true">
        {previewText}
      </span>
      <span className={styles.fontLabel}>{label}</span>
    </button>
  );
}

export type SelectionTagVariant = 'ratio' | 'recommend';

export interface SelectionTagProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  variant: SelectionTagVariant; // ratio: 비율 태그, recommend: 추천 태그
  isSelected?: boolean;
  isDisabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  children: ReactNode;
}

// 비율·추천 태그 (onClick 전달 시 버튼, 미전달 시 정적 배지)
export function SelectionTag({
  variant,
  isSelected = false,
  isDisabled = false,
  onClick,
  className,
  children,
  ...props
}: SelectionTagProps) {
  const isInteractive = onClick !== undefined;
  const variantClass = variant === 'recommend' ? styles.tagRecommend : styles.tagRatio;
  const selectedClass = variant === 'ratio' && isSelected ? styles.tagRatioSelected : '';

  const composedClassName = [
    styles.root,
    isInteractive ? styles.control : '',
    styles.tag,
    variantClass,
    selectedClass,
    isInteractive ? styles.tagInteractive : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (isInteractive) {
    return (
      <button
        type="button"
        disabled={isDisabled}
        aria-pressed={variant === 'ratio' ? isSelected : undefined}
        className={composedClassName}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <span className={composedClassName} {...props}>
      {children}
    </span>
  );
}
