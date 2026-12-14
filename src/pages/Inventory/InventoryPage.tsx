import { GLAZE_COLORS, LIZARDS } from '../../data';
import { LizardImage } from '../../components/LizardImage';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteNav } from '../../components/SiteNav';
import { SageCustomizeForm } from './components/SageCustomizeForm';
import '../../App.css';
import '../Portfolio/PortfolioPage.css';
import './InventoryPage.css';

const SPECIES = [
  { name: 'Lizard', image: '/assets/species-green-lizard.png' },
  { name: 'Newt', image: '/assets/species-red-newt.png' },
  { name: 'Bearded Dragon', image: '/assets/species-bearded-dragon.png' },
];

function downloadSpecies(name: string, imageSrc: string) {
  const a = document.createElement('a');
  a.href = imageSrc;
  a.download = `${name.toLowerCase().replace(/\s+/g, '-')}-reference.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export default function InventoryPage() {
  return (
    <div className="pf-root">
      <SiteNav />
      <main className="inv-page">
        <section className="inv-intro" aria-labelledby="inv-intro-title">
          <div className="inv-intro-inner">
            <h1 id="inv-intro-title" className="inv-intro-title">
              Build a Powerful Lizard!
            </h1>
            <p className="inv-intro-desc">
              Below you&apos;ll find options to
              request your own special lizard protector. Each sage is $44, made to order, and available
              for pickup or delivery in the Bay Area. Turn around time is generally 2 weeks.
              We&apos;re so glad you&apos;re here!
            </p>
          </div>
        </section>

        <section className="inv-sages" aria-labelledby="inv-sages-title">
          <div className="inv-sages-inner">
            <h2 id="inv-sages-title" className="inv-section-title">
              Available Sages
            </h2>
            <div className="inv-list">
              {LIZARDS.map((lizard, i) => (
                <div key={lizard.num} className="inv-row" data-flip={i % 2 === 1 ? '' : undefined}>
                  <div className="inv-portrait" data-species={lizard.species}>
                    <LizardImage
                      species={lizard.species}
                      alt={`${lizard.name} ceramic lizard wizard`}
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div className="inv-text">
                    <h2 className="inv-name">{lizard.name}</h2>
                    <p className="inv-traits">{lizard.traits}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="inv-colors" aria-labelledby="inv-colors-title">
          <div className="inv-colors-inner">
            <h2 id="inv-colors-title" className="inv-section-title">
              Available Colors
            </h2>

            <div className="inv-swatch-frame">
              {GLAZE_COLORS.map(({ name, hex }) => (
                <div key={name} className="inv-swatch">
                  <div className="inv-swatch-chip" style={{ background: hex }} title={name} />
                  <span className="inv-swatch-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="inv-customize" aria-label="Customize your protector">
          <div className="inv-customize-inner">
            <SageCustomizeForm />
          </div>
        </section>

        <section className="inv-reference" aria-labelledby="inv-reference-title">
          <div className="inv-reference-inner">
            <h2 id="inv-reference-title" className="inv-section-title">
              Optional: reference sketches
            </h2>

            <p className="inv-download-note">
              Download a species sketch, mark it up with your ideas, then attach a screenshot in the
              form above.
            </p>

            <div className="inv-species-grid">
              {SPECIES.map(({ name, image }) => (
                <div key={name} className="inv-species-card">
                  <div className="inv-species-sketch">
                    <img
                      src={image}
                      alt={`${name} species reference`}
                      className="inv-species-img"
                    />
                  </div>
                  <span className="inv-species-name">{name}</span>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => downloadSpecies(name, image)}
                  >
                    Download ↓
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
