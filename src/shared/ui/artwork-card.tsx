import styles from './artwork-card.module.css';

interface ArtworkCardProps {
  title: string;
  typeLabel: string;
  imageUrl: string;
  isSelected: boolean;
  onClick: () => void;
}

export function ArtworkCard({ title, typeLabel, imageUrl, isSelected, onClick }: ArtworkCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={`${styles.card} ${styles.small} ${isSelected ? styles.selected : ''}`}
    >
      <img src={imageUrl} alt="" className={`${styles.image} ${styles.smallImage}`} />
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        <p className={styles.text}>{typeLabel}</p>
      </div>
    </button>
  );
}
