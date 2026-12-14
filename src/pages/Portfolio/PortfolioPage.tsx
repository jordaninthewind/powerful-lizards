import { PortfolioLayout } from './PortfolioLayout';
import { FEATURED_WORKS } from './works';

export default function PortfolioPage() {
  return (
    <PortfolioLayout
      statement
      title="Ceramics by Anna Brown"
      lede={
        <>
          SF based ceramicist inspired by her dog Tulsi and regal creatures, big and small
        </>
      }
      works={FEATURED_WORKS}
      customRequest
    />
  );
}
