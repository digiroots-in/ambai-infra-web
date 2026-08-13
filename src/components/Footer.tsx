import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ color: 'var(--paper)', marginBottom: '14px' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '56px', width: '200px' }}>
                <Image src="/images/ambaai_logo.png" alt="Ambaai Logo" fill style={{ objectFit: 'contain', objectPosition: 'left center', transform: 'scale(1.8)', transformOrigin: 'left center' }} />
              </div>
            </div>
            <p>Where innovation meets infrastructure. Execution contractors serving South Maharashtra for 16 years.</p>
          </div>
          <div>
            <h4>Navigate</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>101, Swarajya Bhakti,<br />1959 E Ward, 5th Lane,<br />Rajarampuri, Kolhapur &ndash; 416008</li>
              <li><a href="mailto:ambaaiinfrastructurepvtltd@gmail.com">ambaaiinfrastructurepvtltd@gmail.com</a></li>
            </ul>
          </div>
          <div>
            <h4>Leadership</h4>
            <ul>
              <li>Sagar Subhash Nalavde<br />Managing Director</li>
              <li>Akshraj Pungavakar<br />Managing Director</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Ambaai Infrastructure Pvt. Ltd. All rights reserved.</span>
          <span>Built on trust, focused on quality.</span>
        </div>
      </div>
    </footer>
  );
}
