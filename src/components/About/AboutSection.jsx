import { motion } from 'framer-motion';
import useScrollReveal from '@/hooks/useScrollReveal';
import HudCorner from '@/components/shared/HudCorner';
import ScanLine from '@/components/shared/ScanLine';
import styles from './AboutSection.module.css';

const termRows = [
  { key: 'NAME', val: 'Oğuzhan Yıldırım' },
  { key: 'LOCATION', val: 'İstanbul, Türkiye' },
  { key: 'UNIVERSITY', val: 'Nişantaşı Üniversitesi' },
  { key: 'STATUS', val: 'Open to opportunities' },
  { key: 'FOCUS', val: 'Java · Spring Boot · React' },
  { key: 'PASSION', val: 'Scalable APIs & Clean Code' },
];

const passions = [
  { icon: '☕', name: 'Java & Spring', desc: 'Mikroservis mimarileri, JWT güvenliği ve temiz Spring Boot API\'leri geliştirmek.' },
  { icon: '⚛️', name: 'React / Next.js', desc: 'Modern, hızlı ve kullanıcı dostu arayüzler inşa etmek.' },
  { icon: '🔐', name: 'Güvenli API\'ler', desc: 'Spring Security ile JWT entegrasyonu ve güvenli backend mimarileri.' },
  { icon: '📐', name: 'Clean Code', desc: 'Okunabilir, sürdürülebilir ve ölçeklenebilir kod yazmak bir sanat.' },
];

export default function AboutSection() {
  const { ref: headerRef, inView: headerVisible } = useScrollReveal();
  const { ref: contentRef, inView: contentVisible } = useScrollReveal();

  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className={`${styles.headerLine} ${headerVisible ? styles.visible : ''}`} />
          <h2 className={styles.headerTitle}>ABOUT.SYSTEM</h2>
          <span className={styles.headerNum}>// 01</span>
        </motion.div>

        <div ref={contentRef} className={styles.grid}>
          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={contentVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.terminal}>
              <HudCorner size={16} />
              <ScanLine duration="3s" />
              <div className={styles.terminalBar}>
                <span className={`${styles.dot} ${styles.dotRed}`} />
                <span className={`${styles.dot} ${styles.dotYellow}`} />
                <span className={`${styles.dot} ${styles.dotGreen}`} />
                <span className={styles.terminalTitle}>SYSTEM_PROFILE.sh</span>
              </div>
              <div className={styles.terminalBody}>
                {termRows.map((row, i) => (
                  <motion.div
                    key={row.key}
                    className={styles.termRow}
                    initial={{ opacity: 0, x: -10 }}
                    animate={contentVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    <span className={styles.termPrompt}>&gt;</span>
                    <span className={styles.termKey}>{row.key}:</span>
                    <span className={styles.termVal}>{row.val}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Passion cards */}
          <motion.div
            className={styles.passionGrid}
            initial={{ opacity: 0, x: 40 }}
            animate={contentVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {passions.map((p, i) => (
              <motion.div
                key={p.name}
                className={styles.passionCard}
                initial={{ opacity: 0, y: 20 }}
                animate={contentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <HudCorner size={12} />
                <span className={styles.passionIcon}>{p.icon}</span>
                <span className={styles.passionName}>{p.name}</span>
                <p className={styles.passionDesc}>{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
