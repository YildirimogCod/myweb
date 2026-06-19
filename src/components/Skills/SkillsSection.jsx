import { motion } from 'framer-motion';
import useScrollReveal from '@/hooks/useScrollReveal';
import HudCorner from '@/components/shared/HudCorner';
import SkillBar from './SkillBar';
import { languages, technologies } from '@/data/skills';
import styles from './SkillsSection.module.css';

export default function SkillsSection() {
  const { ref: headerRef, inView: headerVisible } = useScrollReveal();
  const { ref: barsRef, inView: barsVisible } = useScrollReveal();
  const { ref: chipsRef, inView: chipsVisible } = useScrollReveal();

  return (
    <section id="skills" className={styles.section}>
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
          <h2 className={styles.headerTitle}>SKILL.MATRIX</h2>
          <span className={styles.headerNum}>// 02</span>
        </motion.div>

        <div className={styles.grid}>
          {/* Languages */}
          <motion.div
            ref={barsRef}
            className={styles.panel}
            initial={{ opacity: 0, x: -40 }}
            animate={barsVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <HudCorner size={16} />
            <p className={styles.panelTitle}>// Languages</p>
            <div className={styles.bars}>
              {languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0 }}
                  animate={barsVisible ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.1 }}
                >
                  <SkillBar
                    name={lang.name}
                    level={lang.level}
                    icon={lang.icon}
                    inView={barsVisible}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Technologies */}
          <motion.div
            ref={chipsRef}
            className={styles.panel}
            initial={{ opacity: 0, x: 40 }}
            animate={chipsVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <HudCorner size={16} />
            <p className={styles.panelTitle}>// Technologies</p>
            <div className={styles.chips}>
              {technologies.map((tech, i) => (
                <motion.span
                  key={tech.name}
                  className={`${styles.chip} ${styles[tech.category]}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={chipsVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: 'var(--color-cyan)' }} />
                Frontend
              </span>
              <span className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: 'var(--color-blue)' }} />
                Backend
              </span>
              <span className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: '#a0c4ff' }} />
                DevOps
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
