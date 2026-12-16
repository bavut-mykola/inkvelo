import styles from "./footer.module.scss";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <a href="/" className={styles.footerLogo}>
            inkvelo.
          </a>
          <p>A creative space for every idea.</p>
        </div>

        <nav className={styles.footerNavigation}>
          <div className={styles.footerColumn}>
            <h3>Product</h3>
            <ul>
              <li>
                <a href="/features">Features</a>
              </li>
              <li>
                <a href="/editor">Design editor</a>
              </li>
              <li>
                <a href="/showcase">Showcase</a>
              </li>
              <li>
                <a href="/whats-new">What’s new</a>
              </li>
              <li>
                <a href="/get-started">Get started</a>
              </li>
              <li>
                <a href="/updates">Updates</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Explore</h3>
            <ul>
              <li>
                <a href="/explore/graphic-design">Graphic design</a>
              </li>
              <li>
                <a href="/explore/web-design">Web design</a>
              </li>
              <li>
                <a href="/explore/brand-identity">Brand identity</a>
              </li>
              <li>
                <a href="/explore/illustration">Illustration</a>
              </li>
              <li>
                <a href="/explore/typography">Typography</a>
              </li>
              <li>
                <a href="/explore/colour-tools">Colour tools</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Resources</h3>
            <ul>
              <li>
                <a href="/help-center">Help center</a>
              </li>
              <li>
                <a href="/documentation">Documentation</a>
              </li>
              <li>
                <a href="/tutorials">Tutorials</a>
              </li>
              <li>
                <a href="/shortcuts">Shortcuts</a>
              </li>
              <li>
                <a href="/faq">FAQ</a>
              </li>
              <li>
                <a href="/support">Support</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Company</h3>
            <ul>
              <li>
                <a href="/about">About Inkvelo</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
              <li>
                <a href="https://github.com/bavut-mykola/inkvelo">GitHub</a>
              </li>
              <li>
                <a href="/privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="/terms">Terms of Service</a>
              </li>
              <li>
                <a href="/accessibility">Accessibility</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className={styles.footerBottom}>
        <p>© 2026 Inkvelo. All rights reserved.</p>

        <div className={styles.footerLegal}>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
