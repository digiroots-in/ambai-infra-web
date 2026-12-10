import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '14px' }}>
              <Image 
                src="/images/ambaai_logo.svg" 
                alt="Ambaai Logo" 
                width={222} 
                height={100} 
                className="footer-logo" 
              />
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
              <li>Contact &ndash; <a href="tel:+919657201155">9657201155</a></li>
              <li>Office &ndash; <a href="tel:+919096333057">9096333057</a></li>
              <li><a href="mailto:ambaaiinfrastructurepvtLtd@gmail.com" style={{ wordBreak: 'break-all' }}>ambaaiinfrastructurepvtLtd@gmail.com</a></li>
              <li><a href="https://walink.me/skdwva" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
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
