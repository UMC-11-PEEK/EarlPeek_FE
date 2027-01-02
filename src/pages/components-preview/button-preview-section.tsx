import type { ReactNode } from 'react';
import { Button } from '@/shared/ui/button';
import { ArtworkSelectButton, IconButton } from '@/shared/ui/icon-button';
import { SocialLoginButton } from '@/shared/ui/social-login-button';
import styles from './components-preview.module.css';

interface ButtonExampleProps {
  children: ReactNode;
  label: string;
  details: string;
  note?: string;
}

function ButtonExample({ children, label, details, note }: ButtonExampleProps) {
  return (
    <figure className={styles.example}>
      {children}
      <figcaption>
        <div className="type-pretendard-b3-medium">{label}</div>
        <div className={`${styles.details} type-pretendard-b4-regular`}>
          <div>{details}</div>
          {note && <div>{note}</div>}
        </div>
      </figcaption>
    </figure>
  );
}

export function ButtonPreviewSection() {
  return (
    <section id="buttons" className={styles.section} aria-labelledby="buttons-heading">
      <h2 id="buttons-heading" className="type-pretendard-h5-semibold">
        버튼
      </h2>

      <div className={styles.row}>
        <ButtonExample label="큰 버튼" details="468 × 65, R16, #303038" note="글자 B2 Medium">
          <Button variant="large-primary">다음, 작품 움직임</Button>
        </ButtonExample>
        <ButtonExample label="큰 버튼, 비활성" details="468 × 65, R16, #E9E9EC" note="글자 #8A8A90">
          <Button variant="large-primary" disabled>
            다음, 작품 미리보기
          </Button>
        </ButtonExample>
        <ButtonExample label="큰 버튼, 보조" details="126 × 65, R16, #F9F9F9">
          <Button variant="large-secondary">이전</Button>
        </ButtonExample>
        <ButtonExample label="상단 버튼" details="200 × 54, R15, #303038" note="글자 B1 Medium">
          <Button variant="top-action">새 초대장 만들기</Button>
        </ButtonExample>
        <ButtonExample label="흰 버튼" details="186 × 64, R15, #FFFFFF" note="선 1px #EBEBEB">
          <Button variant="white-outline">이미지 변경</Button>
        </ButtonExample>
      </div>

      <div className={styles.row}>
        <ButtonExample label="팝업 버튼, 취소" details="234 × 60, R16, #F9F9F9">
          <Button variant="popup-cancel">취소</Button>
        </ButtonExample>
        <ButtonExample label="팝업 버튼, 확인" details="234 × 60, R16, #303038">
          <Button variant="popup-confirm">비공개로 바꾸기</Button>
        </ButtonExample>
        <ButtonExample label="팝업 버튼, 삭제" details="234 × 60, R16, #E5262B">
          <Button variant="popup-delete">삭제</Button>
        </ButtonExample>
        <ButtonExample label="카카오 로그인" details="480 × 64, R12, #FEE500">
          <SocialLoginButton provider="kakao" />
        </ButtonExample>
      </div>

      <div className={styles.row}>
        <ButtonExample label="네이버 로그인" details="480 × 64, R12, #03C75A">
          <SocialLoginButton provider="naver" />
        </ButtonExample>
        <ButtonExample label="Google 로그인" details="480 × 64, R12, #FFFFFF">
          <SocialLoginButton provider="google" />
        </ButtonExample>
        <ButtonExample label="이전" details="56 × 56, R28, #000000">
          <IconButton action="prev" />
        </ButtonExample>
        <ButtonExample label="다음" details="56 × 56, R28, #000000">
          <IconButton action="next" />
        </ButtonExample>
        <ButtonExample label="닫기" details="54 × 54">
          <IconButton action="close" />
        </ButtonExample>
        <ButtonExample label="줄이기" details="34 × 34, R17, #FFFFFF" note="늘리기도 같은 규격">
          <IconButton action="zoom-out" />
        </ButtonExample>
        <ButtonExample label="늘리기" details="34 × 34, R17, #FFFFFF">
          <IconButton action="zoom-in" />
        </ButtonExample>
      </div>

      <div className={styles.row}>
        <ButtonExample label="작품 선택 전" details="54 × 54">
          <ArtworkSelectButton />
        </ButtonExample>
        <ButtonExample label="작품 선택 후" details="54 × 54">
          <ArtworkSelectButton selected />
        </ButtonExample>
        <ButtonExample label="기본 HTML 버튼" details="variant 미지정">
          <Button>기본 버튼</Button>
        </ButtonExample>
      </div>
    </section>
  );
}
