import { useState } from 'react';
import moonArtwork from '@/shared/assets/icons/sticker/moon.svg';
import sunArtwork from '@/shared/assets/icons/sticker/sun.svg';
import { AddArtworkButton } from '@/shared/ui/add-artwork-button';
import { ArtworkCard } from '@/shared/ui/artwork-card';
import { RegisteredArtworkCard } from '@/shared/ui/registered-artwork-card';
import styles from './components-preview.module.css';

export function ArtworkPreviewSection() {
  const [isArtworkSelected, setIsArtworkSelected] = useState(false);
  const [isRegisteredSelected, setIsRegisteredSelected] = useState(true);
  const [isArtworkAdded, setIsArtworkAdded] = useState(false);

  return (
    <section id="artwork-cards" className={styles.section} aria-labelledby="artwork-cards-heading">
      <h2 id="artwork-cards-heading" className="type-pretendard-h5-semibold">
        작품 카드
      </h2>
      <div className={styles.row}>
        <figure className={`${styles.example} ${styles.cardSlot}`}>
          <ArtworkCard
            title="해"
            typeLabel="평면 작품"
            imageUrl={sunArtwork}
            isSelected={isArtworkSelected}
            onClick={() => setIsArtworkSelected((isSelected) => !isSelected)}
          />
          <figcaption className="type-pretendard-b3-medium">작품 카드</figcaption>
        </figure>
        <figure className={`${styles.example} ${styles.cardSlot}`}>
          <RegisteredArtworkCard
            title="달"
            imageUrl={moonArtwork}
            isSelected={isRegisteredSelected}
            isRepresentative
            onClick={() => setIsRegisteredSelected((isSelected) => !isSelected)}
          />
          <figcaption className="type-pretendard-b3-medium">등록 작품 카드</figcaption>
        </figure>
        <figure className={`${styles.example} ${styles.cardSlot}`}>
          <AddArtworkButton onClick={() => setIsArtworkAdded(true)} />
          <figcaption className="type-pretendard-b3-medium">
            {isArtworkAdded ? '작품 추가 버튼이 눌렸어요' : '작품 추가 버튼'}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
