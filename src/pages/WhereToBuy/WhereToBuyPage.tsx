import { PortfolioLayout } from '../Portfolio/PortfolioLayout';

const STORES = [
  {
    name: 'Locali',
    location: '454 Columbus Ave, San Francisco, CA 94133',
    url: 'https://www.localfriends.co/',
  },
  {
    name: 'Wave Collective',
    location: '663 Haight St, San Francisco, CA 94117',
    url: 'https://www.wavecollectivespace.com/',
  },
  {
    name: 'Disco Clayworks',
    location: '351 9th St #100, San Francisco, CA 94103',
    url: 'https://discoclayworks.com/',
  },
];

export default function WhereToBuyPage() {
  return (
    <PortfolioLayout
      title="Where to Buy"
    >
      <div className="pf-stores-layout">
        <img
          className="pf-stores-photo"
          src="/assets/trust-yourself.jpg"
          alt="Tiny ceramic sages, two ducklings and a toad on moss around a hand-painted sign that says Trust Yourself"
          width={1400}
          height={1374}
        />
        <ul className="pf-stores">
          {STORES.map(store => (
            <li key={store.name} className="pf-store">
              <h2 className="pf-store-name">
                <a href={store.url} target="_blank" rel="noopener noreferrer">
                  {store.name}
                </a>
              </h2>
              <p className="pf-store-location">{store.location}</p>
            </li>
          ))}
        </ul>
      </div>
    </PortfolioLayout>
  );
}
