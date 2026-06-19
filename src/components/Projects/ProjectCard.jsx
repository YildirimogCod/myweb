import { motion } from 'framer-motion';
import HudCorner from '@/components/shared/HudCorner';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, onSelect, index, inView }) {
  const isCompleted = project.status === 'COMPLETED';
  const statusClass = isCompleted ? styles.completed : styles.inProgress;

  return (
    <motion.div
      className={styles.card}
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <HudCorner size={14} />

      <div className={styles.meta}>
        <div className={`${styles.status} ${statusClass}`}>
          <span className={styles.statusDot} />
          <span className={styles.statusText}>{project.status}</span>
        </div>
        <span className={styles.year}>{project.year}</span>
      </div>

      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.subtitle}>{project.subtitle}</p>
      <p className={styles.desc}>{project.description}</p>

      <div className={styles.tags}>
        {project.tags.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>

      <button className={styles.cta} onClick={(e) => { e.stopPropagation(); onSelect(project); }}>
        Open Details &gt;
      </button>
    </motion.div>
  );
}
