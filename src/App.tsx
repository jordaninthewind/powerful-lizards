import { Analytics } from '@vercel/analytics/react';
import { Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, useParams } from 'react-router';

import { SHOW_CUSTOM_LIZARDS } from './features.ts';
import AboutPage from './pages/About/AboutPage.tsx';
import ContactPage from './pages/Contact/ContactPage.tsx';
import DesignSystem from './pages/DesignSystem/DesignSystem.tsx';
import InventoryPage from './pages/Inventory/InventoryPage.tsx';
import CategoryPage from './pages/Portfolio/CategoryPage.tsx';
import PortfolioPage from './pages/Portfolio/PortfolioPage.tsx';
import { categoryPath } from './pages/Portfolio/works.ts';
import ProductPage from './pages/ProductPage.tsx';
import WhereToBuyPage from './pages/WhereToBuy/WhereToBuyPage.tsx';

const OldCategoryRedirect = () => {
  const { slug = '' } = useParams();
  return <Navigate to={categoryPath(slug)} replace />;
};

const router = createBrowserRouter([
  { path: '/', element: <PortfolioPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/where-to-buy', element: <WhereToBuyPage /> },
  { path: '/work', element: <Navigate to="/work/salamander-sages" replace /> },
  { path: '/work/:slug', element: <CategoryPage /> },
  // Old addresses, kept so shared links still work
  { path: '/regal-creatures', element: <Navigate to="/work/regal-creatures" replace /> },
  { path: '/regal-creatures/birds', element: <Navigate to="/work/regal-creatures" replace /> },
  { path: '/regal-creatures/mammals', element: <Navigate to="/work/regal-creatures" replace /> },
  { path: '/regal-creatures/:slug', element: <OldCategoryRedirect /> },
  { path: '/build-a-powerful-lizard', element: SHOW_CUSTOM_LIZARDS ? <InventoryPage /> : <Navigate to="/contact" replace /> },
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