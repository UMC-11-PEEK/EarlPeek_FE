import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArtworkPreviewSection } from './components-preview/artwork-preview-section';
import { ButtonPreviewSection } from './components-preview/button-preview-section';
import styles from './components-preview/components-preview.module.css';
import { SelectionPreviewSection } from './components-preview/selection-preview-section';

export function ComponentsPreviewPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  return (
    <main className={styles.preview}>
      <h1 className="type-pretendard-h5-semibold">컴포넌트 미리보기</h1>
      <nav className={`${styles.navigation} type-pretendard-b3-medium`} aria-label="컴포넌트 분류">
        <a href="#buttons">버튼</a>
        <a href="#selection">선택</a>
        <a href="#artwork-cards">작품 카드</a>
      </nav>
      <ButtonPreviewSection />
      <SelectionPreviewSection />
      <ArtworkPreviewSection />
    </main>
  );
}
