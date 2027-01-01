import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M4.17 10H15.83M11.25 5.42L15.83 10L11.25 14.58"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ width = 20, height = 20, ...props }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M10 4.17V15.83M4.17 10H15.83"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MinusIcon({ width = 18, height = 18, ...props }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4 9H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ImageChangeIcon(props: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M17.4 8.7A6.3 6.3 0 0 0 6.72 6.78L5.1 8.4M5.1 5.1V8.4H8.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.6 15.3A6.3 6.3 0 0 0 17.28 17.22L18.9 15.6M18.9 18.9V15.6H15.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M14.7 6.6L9.3 12L14.7 17.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M9.3 6.6L14.7 12L9.3 17.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M8 8L24 24M24 8L8 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M2.5 9.5L7 14L15.5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KakaoLogoIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M14 6.5C9.31 6.5 5.5 9.48 5.5 13.17C5.5 15.54 7.06 17.63 9.42 18.83L8.43 22.48C8.35 22.77 8.67 23.01 8.93 22.84L13.27 19.98C13.51 20 13.75 20.02 14 20.02C18.69 20.02 22.5 17.04 22.5 13.34C22.5 9.48 18.69 6.5 14 6.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function NaverLogoIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M16.17 13.5L9.81 4.5H4.5V23.5H10.09V14.5L16.45 23.5H23.5V4.5H16.17V13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GoogleLogoIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M23.28 14.23C23.28 13.51 23.22 12.82 23.1 12.16H14V16.08H19.2C18.97 17.28 18.29 18.31 17.27 18.99V21.56H20.39C22.22 19.88 23.28 17.28 23.28 14.23Z"
        fill="#4285F4"
      />
      <path
        d="M14 23.67C16.61 23.67 18.81 22.8 20.39 21.56L17.27 18.99C16.41 19.57 15.3 19.92 14 19.92C11.48 19.92 9.34 18.21 8.58 15.91H5.36V18.56C6.93 21.71 10.21 23.67 14 23.67Z"
        fill="#34A853"
      />
      <path
        d="M8.58 15.91C8.39 15.33 8.27 14.68 8.27 14C8.27 13.32 8.39 12.67 8.58 12.09V9.44H5.36C4.7 10.76 4.33 12.33 4.33 14C4.33 15.67 4.7 17.24 5.36 18.56L8.58 15.91Z"
        fill="#FBBC05"
      />
      <path
        d="M14 8.08C15.42 8.08 16.69 8.57 17.7 9.54L20.47 6.77C18.79 5.2 16.61 4.33 14 4.33C10.21 4.33 6.93 6.29 5.36 9.44L8.58 12.09C9.34 9.79 11.48 8.08 14 8.08Z"
        fill="#EA4335"
      />
    </svg>
  );
}
