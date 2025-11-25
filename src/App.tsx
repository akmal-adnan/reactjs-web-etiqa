import '@/App.css';
import BottomNav from '@/components/BottomNav/BottomNav';
import TopHeader from '@/components/TopHeader/TopHeader';
import { githubRepositories } from '@/data/GithubRepoData';
import Home from '@/pages/Home/Home';
import Settings from '@/pages/Settings/Settings';
import { Route, Routes, useLocation } from 'react-router';
import RepoDetails from './pages/RepoDetails/RepoDetails';

const titles: Record<string, string> = {
  '/': 'Trending Repos',
  '/settings': 'Settings',
};

function AppContent() {
  const location = useLocation();
  const isRepoDetailsPage = location.pathname.startsWith('/repo-details/');

  let currentTitle = titles[location.pathname] || '';
  let showBackButton = false;

  if (isRepoDetailsPage) {
    const repoIdMatch = location.pathname.match(/\/repo-details\/(\d+)/);
    if (repoIdMatch) {
      const repoId = Number(repoIdMatch[1]);
      const repository = githubRepositories.find((repo) => repo.id === repoId);
      currentTitle = repository?.name || 'Repository Details';
      showBackButton = true;
    }
  }

  return (
    <div className="app-shell">
      <TopHeader title={currentTitle} showBackButton={showBackButton} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/repo-details/:repoId" element={<RepoDetails />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
