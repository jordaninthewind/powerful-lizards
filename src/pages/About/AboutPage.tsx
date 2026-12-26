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
            I&apos;m Anna Brown, and I make ceramic creatures in the Outer Richmond in San Francisco.
            Some wear robes, some carry flowers, some clasp their hands sweetly.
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
            I make each one by hand, with no wheel and no molds, shaping the cape, the head, and the hat. I then
            use underglaze to paint them, fire them, and then glaze them. Every head and arm is made by hand, even
            on the Surinam toads. Many think this is tedious, but it&apos;s soothing, and helps me put strong
            emotions in a place that creates something beautiful.
          </p>
          <p>
            I started in 2023 and work in stoneware and porcelain. The smallest creatures are an
            inch tall, and the tallest is two and a half feet. You can find them
            at <Link to="/where-to-buy">these shops</Link>.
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
