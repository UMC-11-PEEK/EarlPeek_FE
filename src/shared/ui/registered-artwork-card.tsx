import styles from './artwork-card.module.css';

interface RegisteredArtworkCardProps {
  title: string;
  imageUrl: string;
  isSelected: boolean;
  isRepresentative: boolean;
  onClick: () => void;
}

export function RegisteredArtworkCard({
  title,
  imageUrl,
  isSelected,
  isRepresentative,
  onClick,
}: RegisteredArtworkCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={`${styles.card} ${styles.large} ${isSelected ? styles.selected : ''}`}
    >
      <img src={imageUrl} alt="" className={`${styles.image} ${styles.largeImage}`} />
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {isRepresentative && <p className={styles.representative}>✱ 대표 작품</p>}
      </div>
      <svg
        className={styles.handle}
        width="8"
        height="14"
        viewBox="0 0 8 14"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="1.5" cy="2" r="1.5" />
        <circle cx="6.5" cy="2" r="1.5" />
        <circle cx="1.5" cy="7" r="1.5" />
        <circle cx="6.5" cy="7" r="1.5" />
        <circle cx="1.5" cy="12" r="1.5" />
        <circle cx="6.5" cy="12" r="1.5" />
      </svg>
    </button>
  );
}
