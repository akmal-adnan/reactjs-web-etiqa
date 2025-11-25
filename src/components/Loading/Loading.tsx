import { FiLoader } from 'react-icons/fi';
import styles from './styles.module.css';

type LoadingProps = {
  message?: string;
  size?: 'small' | 'medium' | 'large';
};

function Loading({ message = 'Loading...', size = 'medium' }: LoadingProps) {
  return (
    <div className={styles.loadingContainer}>
      <FiLoader className={`${styles.loadingIcon} ${styles[size]}`} />
      {message && <p className={styles.loadingText}>{message}</p>}
    </div>
  );
}

export default Loading;
