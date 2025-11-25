import { formatStarCount } from '@/utils/formatStarCount';
import { LiaCodeBranchSolid } from 'react-icons/lia';
import { RiStarFill } from 'react-icons/ri';
import { useLocation } from 'react-router';
import styles from './styles.module.css';

type ParamsProps = {
  id: string;
  name: string;
  description: string;
  ownerName: string;
  ownerAvatar?: string;
  repoStars: string;
  visibility: string;
};

const RepoDetails = () => {
  const { state } = useLocation();
  const {
    id,
    name,
    description,
    ownerName,
    ownerAvatar,
    repoStars,
    visibility,
  } = state as ParamsProps;

  if (!state) {
    return (
      <div className={styles.container}>
        <div className={styles.errorMessage}>Repository not found</div>
      </div>
    );
  }

  // Get first letter of repo name for logo fallback
  const logoLetter = name.charAt(0).toUpperCase();

  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <div className={styles.logoWrapper}>
          {ownerAvatar ? (
            <img
              src={ownerAvatar}
              alt={`${ownerName} logo`}
              className={styles.logoImage}
            />
          ) : (
            <div className={styles.logoLetter}>{logoLetter}</div>
          )}
        </div>
      </div>

      <div className={styles.repoInfo}>
        <h2 className={styles.repoName}>{name}</h2>
        <p className={styles.repoId}>ID: {id}</p>
      </div>

      <div className={styles.cardsContainer}>
        <div className={styles.infoCard}>
          <div className={styles.cardLabel}>Owner</div>
          <div className={styles.cardContent}>
            <img
              src={ownerAvatar}
              alt={`${name} avatar`}
              className={styles.ownerAvatar}
            />
            <span className={styles.ownerName}>{ownerName}</span>
          </div>
        </div>

        <div className={styles.infoCard}>
          <div className={styles.cardLabel}>Stars</div>
          <div className={styles.cardContent}>
            <RiStarFill className={styles.starIcon} />
            <span className={styles.starCount}>
              {formatStarCount(Number(repoStars))}
            </span>
          </div>
        </div>
      </div>

      {description && (
        <div className={styles.descriptionSection}>
          <h3 className={styles.descriptionTitle}>Description</h3>
          <div className={styles.descriptionCard}>
            <p className={styles.descriptionText}>{description}</p>
          </div>
        </div>
      )}

      {visibility === 'public' && (
        <div className={styles.openSourceIndicator}>
          <LiaCodeBranchSolid className={styles.openSourceIcon} />
          <span className={styles.openSourceText}>Open Source</span>
        </div>
      )}
    </div>
  );
};

export default RepoDetails;
