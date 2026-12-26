import { PortfolioLayout } from './PortfolioLayout';
import { FEATURED_WORKS } from './works';

export default function PortfolioPage() {
  return (
    <PortfolioLayout
      statement
      title="Ceramics by Anna Brown"
      lede={
        <>
          Handbuilt regal protectors made with love in San Francisco. We're so glad you're here!
        </>
      }
      works={FEATURED_WORKS}
    />
  );
}
