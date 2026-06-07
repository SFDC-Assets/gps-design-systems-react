import { Footer } from '@sfgps-ds/react-uswds';

export default function FooterPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Footer</h1>
      <Footer
        variant="medium"
        showReturnToTop
        primary={
          <nav aria-label="Footer navigation">
            <ul style={{ listStyle: 'none', display: 'flex', gap: '16px', padding: 0 }}>
              <li><a href="#about">About</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
              <li><a href="#privacy">Privacy policy</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        }
        secondary={
          <div>
            <p>U.S. General Services Agency</p>
            <p>1-800-555-0199 | info@agency.gov</p>
          </div>
        }
      />
      <p data-testid="result">Rendered</p>
    </main>
  );
}
