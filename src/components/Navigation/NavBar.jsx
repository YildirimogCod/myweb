import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './NavBar.module.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Frontend', href: '#frontend' },
  { label: 'Backend', href: '#backend' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map(({ href }) => document.querySelector(href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const handleClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
    >
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <div className={styles.logoIconInner} />
        </div>
        <div className={styles.logoText}>
          <span className={styles.logoName}>OY.Dev</span>
          <span className={styles.logoSub}>
            Portfolio<span className={styles.logoCursor}>_</span>
          </span>
        </div>
      </div>

      {/* Links */}
      <ul className={styles.links}>
        {links.map(({ label, href }) => (
          <li key={href}>
            <button
              className={`${styles.link} ${active === href ? styles.active : ''}`}
              onClick={() => handleClick(href)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
