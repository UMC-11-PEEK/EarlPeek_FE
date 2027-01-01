import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { GoogleLogoIcon, KakaoLogoIcon, NaverLogoIcon } from '@/shared/ui/button-icons';
import styles from '@/shared/ui/button.module.css';

export type SocialLoginProvider = 'kakao' | 'naver' | 'google';

export interface SocialLoginButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  provider: SocialLoginProvider;
}

const PROVIDER_CONFIG: Record<
  SocialLoginProvider,
  {
    className: string;
    defaultLabel: string;
    icon: ReactNode;
  }
> = {
  // 카카오 로그인 버튼
  kakao: {
    className: styles.socialKakao ?? '',
    defaultLabel: '카카오 로그인',
    icon: <KakaoLogoIcon />,
  },
  // 네이버 로그인 버튼
  naver: {
    className: styles.socialNaver ?? '',
    defaultLabel: '네이버 로그인',
    icon: <NaverLogoIcon />,
  },
  // Google 로그인 버튼
  google: {
    className: styles.socialGoogle ?? '',
    defaultLabel: 'Google 로그인',
    icon: <GoogleLogoIcon />,
  },
};

export function SocialLoginButton({
  type = 'button',
  provider,
  className,
  children,
  ...props
}: SocialLoginButtonProps) {
  const config = PROVIDER_CONFIG[provider];
  const composedClassName = [styles.button, styles.social, config.className, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={composedClassName} {...props}>
      <span className={styles.socialIcon}>{config.icon}</span>
      <span className={styles.socialLabel}>{children ?? config.defaultLabel}</span>
      <span className={styles.socialSpacer} aria-hidden="true" />
    </button>
  );
}
