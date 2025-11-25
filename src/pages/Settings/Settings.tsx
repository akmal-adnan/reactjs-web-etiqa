import styles from '@/pages/Settings/styles.module.css';
import { IoSettingsSharp } from 'react-icons/io5';
import {
  FaBell,
  FaChevronRight,
  FaFileAlt,
  FaGithub,
  FaInfoCircle,
  FaLock,
  FaQuestionCircle,
} from 'react-icons/fa';
import { LuRefreshCw } from 'react-icons/lu';

function Settings() {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.settingsHeader}>
        <div className={styles.settingsIconWrapper}>
          <IoSettingsSharp className={styles.settingsIcon} />
        </div>
        <h1 className={styles.settingsTitle}>Settings</h1>
      </div>

      <div className={styles.settingsContent}>
        {/* PREFERENCES Section */}
        <section className={styles.settingsSection}>
          <h2 className={styles.sectionHeader}>PREFERENCES</h2>
          <div className={styles.sectionCard}>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaBell className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>Notifications</span>
              </div>

              <div className={styles.toggleSwitch}>
                <input
                  type="checkbox"
                  id="notifications"
                  className={styles.toggleInput}
                />
                <label
                  htmlFor="notifications"
                  className={styles.toggleLabel}
                ></label>
              </div>
            </div>

            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <LuRefreshCw className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>Auto Refresh</span>
              </div>
              <div className={styles.toggleSwitch}>
                <input
                  type="checkbox"
                  id="autoRefresh"
                  className={styles.toggleInput}
                />
                <label
                  htmlFor="autoRefresh"
                  className={styles.toggleLabel}
                ></label>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT Section */}
        <section className={styles.settingsSection}>
          <h2 className={styles.sectionHeader}>ABOUT</h2>
          <div className={styles.sectionCard}>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaInfoCircle className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>App Version</span>
              </div>
              <span className={styles.settingValue}>1.0.0</span>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaGithub className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>GitHub</span>
              </div>
              <FaChevronRight className={styles.settingArrow} />
            </div>
          </div>
        </section>

        {/* SUPPORT Section */}
        <section className={styles.settingsSection}>
          <h2 className={styles.sectionHeader}>SUPPORT</h2>
          <div className={styles.sectionCard}>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaQuestionCircle className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>Help & Support</span>
              </div>
              <FaChevronRight className={styles.settingArrow} />
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaFileAlt className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>Terms of Service</span>
              </div>
              <FaChevronRight className={styles.settingArrow} />
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingItemLeft}>
                <div className={styles.settingIconWrapper}>
                  <FaLock className={styles.settingIcon} />
                </div>
                <span className={styles.settingLabel}>Privacy Policy</span>
              </div>
              <FaChevronRight className={styles.settingArrow} />
            </div>
          </div>
        </section>
      </div>

      <footer className={styles.settingsFooter}>
        <p className={styles.footerText}>
          Made with ❤️ for GitHub Repositories
        </p>
      </footer>
    </div>
  );
}

export default Settings;
