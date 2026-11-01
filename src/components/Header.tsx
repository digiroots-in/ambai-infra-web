'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [overHero, setOverHero] = useState(true);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setScrolled(currentY > 8);
    setOverHero(currentY < window.innerHeight - 100);
    if (currentY > 80) {
      setVisible(currentY < lastScrollY || currentY < 40);
    } else {
      setVisible(true);
    }
    setLastScrollY(currentY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setOverHero(window.scrollY < window.innerHeight - 100);
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <header
      className={`site-header${isHome ? ' is-home' : ''}${scrolled ? ' scrolled' : ''}${isHome && overHero && !isOpen ? ' over-hero' : ''}`}
      style={{ transform: visible ? 'translateY(0)' : 'translateY(-100%)' }}
    >
      <nav className="nav container">
        <Link href="/" className="brand" onClick={() => setIsOpen(false)}>
          <Image
            src="/images/ambaai_logo.png"
            alt="Ambaai Infrastructure"
            width={180}
            height={60}
            priority
            style={{ display: 'block', height: '60px', width: 'auto' }}
          />
        </Link>

        <ul className={`nav-links${isOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={pathname === item.href ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="nav-mobile-cta">
            <Link href="/contact" className="btn btn-clay" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setIsOpen(false)}>
              Contact Us &rarr;
            </Link>
          </li>
        </ul>

        <div className="nav-cta">
          <Link href="/contact" className="btn btn-clay btn-desktop-cta">
            Contact Us <span aria-hidden="true" className="btn-arrow">&rarr;</span>
          </Link>
          <button
            className={`nav-toggle${isOpen ? ' open' : ''}`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(prev => !prev)}
          >
            <span />
          </button>
        </div>
      </nav>

      {isOpen && <div className="nav-backdrop" onClick={() => setIsOpen(false)} />}
    </header>
  );
}