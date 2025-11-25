import styles from '@/components/TopHeader/styles.module.css';
import { RiArrowLeftLine } from 'react-icons/ri';
import { useNavigate } from 'react-router';

type TopHeaderProps = {
  title: string;
  showBackButton?: boolean;
};

function TopHeader({ title, showBackButton = false }: TopHeaderProps) {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <header className={styles.topHeader}>
      {showBackButton && (
        <button
          className={styles.backButton}
          onClick={handleBackClick}
          aria-label="Go back"
        >
          <RiArrowLeftLine className={styles.backIcon} />
          <span className={styles.backText}>Back</span>
        </button>
      )}
      <h1 className={styles.topHeaderTitle}>{title}</h1>
    </header>
  );
}

export default TopHeader;
