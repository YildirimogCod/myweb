import { motion } from 'framer-motion';
import useTypewriter from '@/hooks/useTypewriter';
import styles from './HeroSection.module.css';

const TITLES = ['Full Stack Developer', 'Java & Spring Boot Dev', 'React / Next.js Craftsman', 'Computer Eng. Student'];

const fadeLeft = (delay) => ({
  initial: { x: -60, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

const fadeRight = (delay) => ({
  initial: { x: 60, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

export default function HeroSection() {
  const displayText = useTypewriter(TITLES);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {/* ── Left ── */}
        <div className={styles.left}>
          <motion.div className={styles.systemLabel} {...fadeLeft(0.3)}>
            <span className={styles.dot} />
            System Initialized
          </motion.div>

          <motion.h1 className={styles.name} {...fadeLeft(0.5)}>
            Oğuzhan Yıldırım
          </motion.h1>

          <motion.div className={styles.typewriterRow} {...fadeLeft(0.7)}>
            {displayText}
            <span className={styles.typewriterCursor}>|</span>
          </motion.div>

          <motion.p className={styles.bio} {...fadeLeft(0.9)}>
            İstanbul Nişantaşı Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. React ile
            frontend'e adım attım; şu an asıl odağım <strong>Java & Spring Boot</strong> —
            mikroservis mimarileri, JWT güvenliği ve ölçeklenebilir API'ler geliştiriyorum.
          </motion.p>

          <motion.div className={styles.buttons} {...fadeLeft(1.1)}>
            <button
              className={styles.btnPrimary}
              onClick={() => document.querySelector('#frontend')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <button className={styles.btnSecondary}>Download CV</button>
          </motion.div>

          <motion.div className={styles.stats} {...fadeLeft(1.3)}>
            <div className={styles.stat}><strong>8+</strong> Projects</div>
            <div className={styles.stat}><strong>2+</strong> Years</div>
            <div className={styles.stat}><strong>14+</strong> Technologies</div>
          </motion.div>
        </div>

        {/* ── Right — Avatar ── */}
        <motion.div className={styles.right} {...fadeRight(0.6)}>
          <div className={styles.avatarWrap}>
            <div className={`${styles.ring} ${styles.ringOuter}`}>
              <span className={styles.tick} />
              <span className={styles.tick} />
              <span className={styles.tick} />
              <span className={styles.tick} />
            </div>
            <div className={`${styles.ring} ${styles.ringMiddle}`} />
            <div className={`${styles.ring} ${styles.ringInner}`} />
            <div className={styles.arcSpinner1} />
            <div className={styles.arcSpinner2} />
            <div className={styles.arcSpinner3} />
            <div className={styles.avatarPlaceholder}>
              <span className={styles.initials}>OY</span>
            </div>
            <div className={styles.radarWrap}>
              <div className={styles.ping} />
              <div className={styles.ping} />
            </div>
          </div>
        </motion.div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.chevron} />
      </div>
    </section>
  );
}
