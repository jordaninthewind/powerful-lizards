import { Link } from 'react-router';

import { PortfolioLayout } from '../Portfolio/PortfolioLayout';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <PortfolioLayout
      title="About"
    >
      <section className="ab-layout" aria-label="About the artist">
        <figure className="ab-photo">
          <img
            src="/assets/market-stall.jpg"
            alt="Holding a red-robed ceramic sage beside the Tulsi and Friends market stall, its wooden shelves and moss filled with tiny sages and animals"
            width={1600}
            height={1449}
          />
        </figure>

        <div className="ab-text">

          <p>
            I&apos;m Anna Brown, a ceramic artist in San Francisco. I make protectors: salamander sages in tall
            hats, geese in sweaters, and toads carrying their babies on their backs.
          </p>
          <p>
            Tulsi and Friends began as a homage to my dog, Tulsi: a one-in-infinity creature who taught me
            what it meant to feel joy.
          </p>
          <p>
            During a difficult time for us, I started making little protectors in the form of salamander sages.
            They&apos;re inspired by the newts and lizards I used to search for in the woods where I grew
            up. Looking under rocks and catching creatures in my pond was my safe place, so that&apos;s where I went for refuge.
          </p>
          <p>
            I try to bring Tulsi&apos;s spirit into everything I make. Each of my creations is meant to extend the
            sweetness of her soul and the protective love and presence that all creatures deserve.
          </p>
          <p>
            Every piece is built by hand in stoneware or porcelain, without a wheel or molds. I shape each one,
            paint its robes, hearts and flowers, then glaze and fire it. No two come out alike. The smallest
            stand just an inch tall, and the tallest reach two and a half feet.
          </p>
          <p>
            I started working in clay in 2023, and I make everything in the Outer Richmond. You can find my
            creatures at <Link to="/where-to-buy">Locali, Wave Collective and Disco Clayworks</Link> in San Francisco.
          </p>

          <dl className="pf-contact ab-contact">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:anna@tulsiandfriends.com">anna@tulsiandfriends.com</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href="https://www.instagram.com/tulsi.and.friends" target="_blank" rel="noopener noreferrer">
                  @tulsi.and.friends
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <figure className="ab-photo ab-photo--tulsi">
          <img
            src="/assets/tulsi.jpg"
            alt="Tulsi, a small tan dog, resting in a fluffy bed beside a tall ceramic salamander sage"
            loading="lazy"
          />
          <figcaption className="ab-caption">Tulsi, with one of her protectors</figcaption>
        </figure>
      </section>
    </PortfolioLayout>
  );
}
