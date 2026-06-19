import { motion } from 'framer-motion';
import styles from './SkillBar.module.css';

export default function SkillBar({ name, level, icon, inView }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.labelRow}>
        <span className={styles.name}>
          {icon && <span className={styles.icon}>{icon}</span>}
          {name}
        </span>
        <span className={styles.pct}>{level}%</span>
      </div>
      <div className={styles.track}>
        <motion.div
          className={styles.fill}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
        />
      </div>
    </div>
  );
}
