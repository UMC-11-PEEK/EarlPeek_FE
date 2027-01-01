import type { ButtonHTMLAttributes, ReactNode } from 'react';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
} from '@/shared/ui/button-icons';
import styles from '@/shared/ui/button.module.css';

export type IconButtonAction = 'prev' | 'next' | 'close' | 'zoom-out' | 'zoom-in';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  action: IconButtonAction;
  icon?: ReactNode;
}

const ICON_BUTTON_CONFIG: Record<
  IconButtonAction,
  {
    className: string;
    defaultLabel: string;
    icon: ReactNode;
  }
> = {
  // 원형 이전 버튼
  prev: {
    className: styles.navCircle ?? '',
    defaultLabel: '이전',
    icon: <ChevronLeftIcon />,
  },
  // 원형 다음 버튼
  next: {
    className: styles.navCircle ?? '',
    defaultLabel: '다음',
    icon: <ChevronRightIcon />,
  },
  // 닫기 버튼
  close: {
    className: styles.close ?? '',
    defaultLabel: '닫기',
    icon: <CloseIcon />,
  },
  // 줄이기 버튼
  'zoom-out': {
    className: styles.zoom ?? '',
    defaultLabel: '줄이기',
    icon: <MinusIcon width={18} height={18} />,
  },
  // 늘리기 버튼
  'zoom-in': {
    className: styles.zoom ?? '',
    defaultLabel: '늘리기',
    icon: <PlusIcon width={18} height={18} />,
  },
};

export function IconButton({
  type = 'button',
  action,
  icon,
  className,
  title,
  'aria-label': ariaLabel,
  ...props
}: IconButtonProps) {
  const config = ICON_BUTTON_CONFIG[action];
  const resolvedLabel = ariaLabel ?? config.defaultLabel;
  const composedClassName = [styles.button, styles.iconOnly, config.className, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={composedClassName}
      aria-label={resolvedLabel}
      title={title ?? resolvedLabel}
      {...props}
    >
      <span className={styles.iconSlot}>{icon ?? config.icon}</span>
    </button>
  );
}

export interface ArtworkSelectButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  selected?: boolean; // false: 작품 선택 전 버튼, true: 작품 선택 후 버튼
}

export function ArtworkSelectButton({
  type = 'button',
  selected = false,
  className,
  title,
  'aria-label': ariaLabel,
  ...props
}: ArtworkSelectButtonProps) {
  const resolvedLabel = ariaLabel ?? '작품 선택';
  const composedClassName = [
    styles.button,
    styles.iconOnly,
    styles.artworkSelect,
    selected ? styles.artworkSelectSelected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={composedClassName}
      aria-label={resolvedLabel}
      aria-pressed={selected}
      title={title ?? (selected ? '작품 선택됨' : resolvedLabel)}
      {...props}
    >
      <span className={styles.artworkSelectInner}>
        {selected ? <CheckIcon /> : <PlusIcon width={18} height={18} />}
      </span>
    </button>
  );
}
