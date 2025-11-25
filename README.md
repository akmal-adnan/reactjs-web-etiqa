# GitHub Trending Repositories Web App

A modern, responsive web application for browsing trending GitHub repositories with infinite scroll functionality. Built with React, TypeScript, and Vite.

## Features

- 🔥 **Trending Repositories**: Browse trending GitHub repositories sorted by stars
- ♾️ **Infinite Scroll**: Automatically loads more repositories as you scroll down
- 📱 **Responsive Design**: Mobile-first design with a clean, modern UI
- 🔍 **Repository Details**: View detailed information about each repository
- ⚡ **Fast Performance**: Optimized with React hooks and efficient state management
- 🎨 **Modern UI**: Clean interface with CSS Modules and design tokens
- 🔄 **Error Handling**: Graceful error handling with retry functionality
- 📊 **Real-time Data**: Fetches live data from GitHub API

## Tech Stack

- **React 19.2** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router 7** - Client-side routing
- **React Icons** - Icon library
- **CSS Modules** - Scoped styling

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BottomNav/      # Bottom navigation bar
│   ├── Loading/        # Loading spinner component
│   ├── TopHeader/      # Top header with back button
│   └── TrendingRepositories/  # Repository list component
├── hooks/              # Custom React hooks
│   ├── useGitHubRepositories.ts  # GitHub API data fetching
│   └── useInfiniteScroll.ts      # Infinite scroll logic
├── pages/              # Page components
│   ├── Home/           # Home page with trending repos
│   ├── RepoDetails/    # Repository details page
│   └── Settings/       # Settings page
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── data/               # Static data (fallback)
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd reactjs-web-etiqa
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Browsing Repositories

1. The home page displays trending GitHub repositories
2. Scroll down to automatically load more repositories (infinite scroll)
3. Click on any repository to view its details

### Repository Details

- View repository name, ID, and description
- See owner information with avatar
- Check star count
- View open source indicator

### Navigation

- Use the bottom navigation to switch between Trending and Settings
- Use the back button in the header to navigate back from repository details

## Key Features

### Infinite Scroll

The app uses the Intersection Observer API to detect when the user scrolls near the bottom of the page. When triggered, it automatically fetches the next page of repositories.

**Custom Hook**: `useInfiniteScroll`

- Configurable root margin and threshold
- Prevents duplicate fetches
- Handles loading and error states

### GitHub API Integration

**Custom Hook**: `useGitHubRepositories`

- Fetches trending repositories from GitHub API
- Handles pagination
- Error handling with cooldown period
- Prevents page increment on error (allows retry)

### State Management

- Uses React Router's state navigation to pass data between pages
- Efficient state updates with React hooks
- No external state management library needed

## API

The app uses the GitHub Search API:

```
GET https://api.github.com/search/repositories?q=created:>2024-07-15&sort=stars&order=desc
```

## Development

### Code Style

- TypeScript for type safety
- ESLint for code quality
- CSS Modules for scoped styles
- Functional components with hooks

### Custom Hooks

#### `useGitHubRepositories`

Fetches and manages GitHub repository data with pagination support.

**Returns:**

- `repositories`: Array of repository objects
- `isLoading`: Initial loading state
- `isLoadingMore`: Loading more items state
- `error`: Error message if any
- `handleLoadMore`: Function to load next page

#### `useInfiniteScroll`

Manages infinite scroll behavior using Intersection Observer.

**Options:**

- `isLoading`: Prevent observation while loading
- `isLoadingMore`: Prevent observation while loading more
- `error`: Error state
- `onLoadMore`: Callback when scroll reaches bottom
- `hasData`: Allow retry on error if data exists
- `rootMargin`: Distance from bottom to trigger (default: '0px')
- `threshold`: Visibility threshold (default: 0.1)

## Design System

The app uses CSS custom properties (design tokens) for consistent styling:

- **Colors**: Primary, secondary, active states
- **Typography**: Font sizes, weights, line heights
- **Spacing**: Consistent spacing scale
- **Layout**: Container padding, header/nav heights

## Error Handling

- Network errors are caught and displayed to the user
- Error cooldown prevents rapid retry attempts
- Infinite scroll can retry loading if data already exists
- Page number doesn't increment on error (allows retry of same page)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is private and proprietary.

## Contributing

This is a private project. Contributions are not accepted at this time.

---

Built with ❤️ using React and TypeScript
