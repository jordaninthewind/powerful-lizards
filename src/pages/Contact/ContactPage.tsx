import { PortfolioLayout } from '../Portfolio/PortfolioLayout';

export default function ContactPage() {
  return (
    <PortfolioLayout
      title="Contact"
      customRequest
      centerCustomRequest
    >
      <dl className="pf-contact">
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
    </PortfolioLayout>
  );
}
