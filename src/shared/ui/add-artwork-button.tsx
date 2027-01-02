import { PlusIcon } from '@/shared/ui/button-icons';
import styles from './artwork-card.module.css';

interface AddArtworkButtonProps {
  onClick: () => void;
}

export function AddArtworkButton({ onClick }: AddArtworkButtonProps) {
  return (
    <button type="button" onClick={onClick} className={`${styles.card} ${styles.add}`}>
      <PlusIcon width={24} height={24} />
      작품 추가
    </button>
  );
}
