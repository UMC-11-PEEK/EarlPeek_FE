import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRightIcon, ConversionIcon, PlusIcon } from '@/shared/ui/button-icons';
import styles from '@/shared/ui/button.module.css';

export type ButtonVariant =
  | 'large-primary'
  | 'large-secondary'
  | 'top-action'
  | 'white-outline'
  | 'popup-cancel'
  | 'popup-confirm'
  | 'popup-delete';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  showDefaultIcon?: boolean;
}

const VARIANT_CLASS_MAP: Record<ButtonVariant, string> = {
  'large-primary': styles.largePrimary ?? '', // 큰 버튼 (disabled 시 큰 비활성 버튼)
  'large-secondary': styles.largeSecondary ?? '', // 큰 보조 버튼
  'top-action': styles.topAction ?? '', // 상단 버튼
  'white-outline': styles.whiteOutline ?? '', // 이미지 변경 버튼 (흰 버튼)
  'popup-cancel': styles.popupCancel ?? '', // 팝업 취소 버튼
  'popup-confirm': styles.popupConfirm ?? '', // 팝업 확인 버튼
  'popup-delete': styles.popupDelete ?? '', // 팝업 삭제 버튼
};

function resolveDefaultLeadingIcon(variant: ButtonVariant): ReactNode {
  if (variant === 'top-action') {
    return <PlusIcon />;
  }
  if (variant === 'white-outline') {
    return <ConversionIcon />;
  }
  return null;
}

function resolveDefaultTrailingIcon(variant: ButtonVariant): ReactNode {
  if (variant === 'large-primary') {
    return <ArrowRightIcon />;
  }
  return null;
}

export function Button({
  type = 'button',
  variant,
  leadingIcon,
  trailingIcon,
  showDefaultIcon = true,
  className,
  children,
  ...props
}: ButtonProps) {
  if (!variant) {
    const composedClassName = [styles.nativeButton, className].filter(Boolean).join(' ');

    return (
      <button type={type} className={composedClassName} {...props}>
        {children}
      </button>
    );
  }

  const resolvedLeadingIcon =
    leadingIcon !== undefined
      ? leadingIcon
      : showDefaultIcon
        ? resolveDefaultLeadingIcon(variant)
        : null;
  const resolvedTrailingIcon =
    trailingIcon !== undefined
      ? trailingIcon
      : showDefaultIcon
        ? resolveDefaultTrailingIcon(variant)
        : null;

  const composedClassName = [styles.button, VARIANT_CLASS_MAP[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={composedClassName} {...props}>
      {resolvedLeadingIcon ? <span className={styles.iconSlot}>{resolvedLeadingIcon}</span> : null}
      <span>{children}</span>
      {resolvedTrailingIcon ? (
        <span className={styles.iconSlot}>{resolvedTrailingIcon}</span>
      ) : null}
    </button>
  );
}
