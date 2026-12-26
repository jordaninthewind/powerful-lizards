import { ContactForm } from '../../components/ContactForm';
import { PortfolioLayout } from '../Portfolio/PortfolioLayout';

export default function ContactPage() {
  return (
    <PortfolioLayout
      title="Contact"
      customRequest
      centerCustomRequest
    >
      <div className="pf-stores-layout">
        <img
          className="pf-stores-photo pf-contact-photo"
          src="/assets/sage-on-moss.jpg"
          alt="Tiny red ceramic sage in a pointed green hat, standing on a mossy log in the woods"
          width={1400}
          height={1866}
        />
        <div className="pf-contact-details">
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
          <ContactForm />
        </div>
      </div>
    </PortfolioLayout>
  );
}
