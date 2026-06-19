import { useEffect } from 'react';
import { motion } from 'framer-motion';
import HudCorner from '@/components/shared/HudCorner';
import ScanLine from '@/components/shared/ScanLine';
import styles from './ProjectModal.module.css';

const panelVariants = {
  hidden: { scale: 0.88, opacity: 0, y: 30 },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 220, damping: 22, delay: 0.05 },
  },
  exit: { scale: 0.92, opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export default function ProjectModal({ project, allProjects, onClose }) {
  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const isCompleted = project.status === 'COMPLETED';

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const goTo = (idx) => {
    const next = allProjects[idx];
    if (next) onClose(next);
  };

  const specs = [
    { key: 'Identifier', val: project.id.toUpperCase() },
    { key: 'Status', val: project.status },
    { key: 'Year', val: project.year },
    { key: 'Category', val: project.id.startsWith('fe') ? 'Frontend' : 'Backend' },
    { key: 'Stack Depth', val: `${project.tags.length} technologies` },
  ];

  const statEntries = Object.entries(project.stats);

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.panel}
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <HudCorner size={24} />
        <ScanLine duration="1.8s" delay="0.3s" />

        {/* Header */}
        <div className={styles.headerBar}>
          <div className={styles.headerBarLeft}>
            <div className={styles.headerSquare} />
            <span className={styles.headerId}>PROJECT // {project.id.toUpperCase()}</span>
          </div>
          <div className={styles.headerTitle}>{project.title}</div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Left */}
          <div className={styles.left}>
            <h2 className={styles.projectTitle}>{project.title}</h2>
            <div className={`${styles.status} ${isCompleted ? styles.statusCompleted : styles.statusProgress}`}>
              <span className={styles.statusDot} />
              {project.status}
            </div>
            <p className={styles.longDesc}>{project.longDescription}</p>

            <p className={styles.subLabel}>// Tech Stack</p>
            <div className={styles.tags}>
              {project.tags.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>

            <p className={styles.subLabel}>// Project Stats</p>
            <div className={styles.statsRow}>
              {statEntries.map(([key, val]) => (
                <div key={key} className={styles.statChip}>
                  <span className={styles.statValue}>{val}</span>
                  <span className={styles.statKey}>{key}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className={styles.right}>
            <div className={styles.specsPanel}>
              <p className={styles.specsPanelTitle}>// Project Specs</p>
              {specs.map((s, i) => (
                <motion.div
                  key={s.key}
                  className={styles.specRow}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                >
                  <span className={styles.specKey}>{s.key}</span>
                  <span className={styles.specVal}>{s.val}</span>
                </motion.div>
              ))}
            </div>

            <div className={styles.actions}>
              <a
                className={styles.btnGithub}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                &#60; Github Repo
              </a>
              {project.liveUrl && project.liveUrl !== '#' ? (
                <a
                  className={styles.btnLive}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo &#62;
                </a>
              ) : (
                <span className={`${styles.btnLive} ${styles.btnDisabled}`}>
                  Live Demo &#62;
                </span>
              )}
            </div>

            <div className={styles.arcWrap}>
              <div className={styles.arc} />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <span className={styles.sysLabel}>JARVIS v2.5.1 // ACTIVE</span>

          <div className={styles.dots}>
            {allProjects.map((p, i) => (
              <button
                key={p.id}
                className={`${styles.navDot} ${i === currentIdx ? styles.active : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.title}`}
              />
            ))}
          </div>

          <div className={styles.navBtns}>
            <button
              className={styles.navBtn}
              disabled={currentIdx === 0}
              onClick={() => goTo(currentIdx - 1)}
            >
              &#60; Prev
            </button>
            <button
              className={styles.navBtn}
              disabled={currentIdx === allProjects.length - 1}
              onClick={() => goTo(currentIdx + 1)}
            >
              Next &#62;
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
