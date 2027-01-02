import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import arrowRightSvg from '@/shared/assets/icons/line-icons/arrow-right.svg';
import checkSvg from '@/shared/assets/icons/line-icons/check.svg';
import chevronLeftSvg from '@/shared/assets/icons/line-icons/chevron-left.svg';
import chevronRightSvg from '@/shared/assets/icons/line-icons/chevron-right.svg';
import closeSvg from '@/shared/assets/icons/line-icons/close.svg';
import conversionSvg from '@/shared/assets/icons/line-icons/conversion.svg';
import minusSvg from '@/shared/assets/icons/line-icons/minus.svg';
import plusSvg from '@/shared/assets/icons/line-icons/plus.svg';
import googleLogo from '@/shared/assets/logos/google.svg';
import kakaoLogo from '@/shared/assets/logos/kakao.svg';
import naverLogo from '@/shared/assets/logos/naver.svg';

interface LineIconProps extends ComponentPropsWithoutRef<'span'> {
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
}

interface AssetLineIconProps extends LineIconProps {
  src: string;
}

function AssetLineIcon({ src, width, height, style, ...props }: AssetLineIconProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width,
        height,
        backgroundColor: 'currentColor',
        mask: `url("${src}") center / contain no-repeat`,
        ...style,
      }}
    />
  );
}

export function ArrowRightIcon({ width = 20, height = 20, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={arrowRightSvg} width={width} height={height} />;
}

export function ConversionIcon({ width = 23, height = 28, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={conversionSvg} width={width} height={height} />;
}

export function PlusIcon({ width = 20, height = 20, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={plusSvg} width={width} height={height} />;
}

export function MinusIcon({ width = 18, height = 18, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={minusSvg} width={width} height={height} />;
}

export function ChevronLeftIcon({ width = 24, height = 24, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={chevronLeftSvg} width={width} height={height} />;
}

export function ChevronRightIcon({ width = 24, height = 24, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={chevronRightSvg} width={width} height={height} />;
}

export function CloseIcon({ width = 32, height = 32, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={closeSvg} width={width} height={height} />;
}

export function CheckIcon({ width = 18, height = 18, ...props }: LineIconProps) {
  return <AssetLineIcon {...props} src={checkSvg} width={width} height={height} />;
}

type LogoProps = Omit<ComponentPropsWithoutRef<'img'>, 'alt' | 'src'>;

export function KakaoLogoIcon({ width = 28, height = 28, ...props }: LogoProps) {
  return <img {...props} src={kakaoLogo} width={width} height={height} alt="" />;
}

export function NaverLogoIcon({ width = 28, height = 28, ...props }: LogoProps) {
  return <img {...props} src={naverLogo} width={width} height={height} alt="" />;
}

export function GoogleLogoIcon({ width = 28, height = 28, ...props }: LogoProps) {
  return <img {...props} src={googleLogo} width={width} height={height} alt="" />;
}
