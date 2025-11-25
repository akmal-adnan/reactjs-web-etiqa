import Loading from '@/components/Loading/Loading';
import styles from '@/components/TrendingRepositories/styles.module.css';
import { useGitHubRepositories } from '@/hooks/useGitHubRepositories';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { formatStarCount } from '@/utils/formatStarCount';
import { RiStarFill } from 'react-icons/ri';
import { useNavigate } from 'react-router';

function TrendingRepositories() {
  const navigate = useNavigate();
  const {
    repositories: data,
    isLoading,
    isLoadingMore,
    error,
    handleLoadMore,
  } = useGitHubRepositories();

  const sentinelRef = useInfiniteScroll<HTMLLIElement>({
    isLoading,
    isLoadingMore,
    error,
    onLoadMore: handleLoadMore,
    hasData: data.length > 0,
  });

  const handleRepoClick = ({
    repoId,
    index,
  }: {
    repoId: number;
    index: number;
  }) => {
    navigate(`/repo-details/${repoId}`, {
      state: {
        id: repoId,
        name: data[index].name,
        description: data[index].description,
        ownerName: data[index].owner.login,
        ownerAvatar: data[index].owner.avatar_url,
        repoStars: data[index].stargazers_count,
        visibility: data[index].visibility,
      },
    });
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <Loading message="Loading repositories..." size="medium" />
      </div>
    );
  }

  if (error && data.length === 0) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorText}>{error}</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <p className={styles.emptyText}>No repositories found</p>
      </div>
    );
  }

  return (
    <>
      <ul className={styles.repositoryList}>
        {data.map((repo, index) => (
          <li
            key={repo.id}
            className={styles.repositoryItem}
            onClick={() => handleRepoClick({ repoId: repo.id, index: index })}
          >
            <div className={styles.repositoryItem__header}>
              <h2 className={styles.repositoryItem__name}>{repo.name}</h2>
            </div>

            {repo.description && (
              <p className={styles.repositoryItem__description}>
                {repo.description}
              </p>
            )}

            <div className={styles.repositoryItem__footerContainer}>
              <div className={styles.repositoryItem__footer}>
                <img
                  src={repo.owner.avatar_url}
                  alt={`${repo.owner.login} avatar`}
                  className={styles.ownerAvatar}
                />
                <span className={styles.ownerName}>{repo.owner.login}</span>
              </div>

              <div className={styles.repositoryItem__footer}>
                <RiStarFill className={styles.starIcon} />
                <span className={styles.starText}>
                  {formatStarCount(repo.stargazers_count)}
                </span>
              </div>
            </div>
          </li>
        ))}
        {/* Sentinel element for infinite scroll */}
        <li ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      </ul>

      {isLoadingMore && (
        <div className={styles.loadingMoreContainer}>
          <Loading message="Loading more repositories..." size="small" />
        </div>
      )}
    </>
  );
}

export default TrendingRepositories;
