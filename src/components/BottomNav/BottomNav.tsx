import { Link, useLocation } from 'react-router';
import { RiStarFill } from 'react-icons/ri';
import { IoSettingsSharp } from 'react-icons/io5';
import styles from '@/components/BottomNav/styles.module.css';

function BottomNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={styles.bottomNav}>
      <Link
        to="/"
        className={`${styles.bottomNavItem} ${
          isActive('/') ? styles.bottomNavActive : ''
        }`}
      >
        <RiStarFill className={styles.bottomNavIcon} />
        <span className={styles.bottomNavLabel}>Trending</span>
      </Link>

      <Link
        to="/settings"
        className={`${styles.bottomNavItem} ${
          isActive('/settings') ? styles.bottomNavActive : ''
        }`}
      >
        <IoSettingsSharp className={styles.bottomNavIcon} />
        <span className={styles.bottomNavLabel}>Settings</span>
      </Link>
    </nav>
  );
}

export default BottomNav;
