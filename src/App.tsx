import { Analytics } from '@vercel/analytics/react';
import { Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';

import AboutPage from './pages/About/AboutPage.tsx';
import ContactPage from './pages/Contact/ContactPage.tsx';
import DesignSystem from './pages/DesignSystem/DesignSystem.tsx';
import InventoryPage from './pages/Inventory/InventoryPage.tsx';
import CategoryPage from './pages/Portfolio/CategoryPage.tsx';
import PortfolioPage from './pages/Portfolio/PortfolioPage.tsx';
import ProductPage from './pages/ProductPage.tsx';
import WhereToBuyPage from './pages/WhereToBuy/WhereToBuyPage.tsx';

const router = createBrowserRouter([
  { path: '/', element: <PortfolioPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/where-to-buy', element: <WhereToBuyPage /> },
  { path: '/regal-creatures', element: <Navigate to="/regal-creatures/salamander-sages" replace /> },
  { path: '/regal-creatures/:slug', element: <CategoryPage /> },
  { path: '/build-a-powerful-lizard', element: <InventoryPage /> },
  { path: '/inventory', element: <Navigate to="/build-a-powerful-lizard" replace /> },
  { path: '/design-system', element: <DesignSystem /> },
  { path: '/products/:productId', element: <ProductPage /> },
])

const App = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <RouterProvider router={router} />
    <Analytics />
  </Suspense>
);

export default App;