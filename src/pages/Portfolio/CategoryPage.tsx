import { Navigate, useParams } from 'react-router';

import { PortfolioLayout } from './PortfolioLayout';
import { CATEGORIES } from './works';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find(c => c.slug === slug);

  if (!category) return <Navigate to="/" replace />;

  return (
    <PortfolioLayout
      title={category.label}
      lede={category.blurb}
      notes={category.notes}
      works={category.works}
      customRequest={category.customRequest}
    />
  );
}
