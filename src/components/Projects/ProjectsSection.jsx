import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useScrollReveal from '@/hooks/useScrollReveal';
import GlowDivider from '@/components/shared/GlowDivider';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { frontendProjects } from '@/data/frontendProjects';
import { backendProjects } from '@/data/backendProjects';
import styles from './ProjectsSection.module.css';

const allProjects = [...frontendProjects, ...backendProjects];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const { ref: headerRef, inView: headerVisible } = useScrollReveal();
  const { ref: feRef, inView: feVisible } = useScrollReveal();
  const { ref: beRef, inView: beVisible } = useScrollReveal();

  const handleSelect = (project) => setSelectedProject(project);
  const handleClose = (nextProject) => {
    if (nextProject && typeof nextProject === 'object' && nextProject.id) {
      setSelectedProject(nextProject);
    } else {
      setSelectedProject(null);
    }
  };

  return (
    <>
      <section id="frontend" className={styles.section}>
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
            <h2 className={styles.headerTitle}>PROJECT.DATABASE</h2>
            <span className={styles.headerNum}>// 03</span>
          </motion.div>

          {/* Frontend */}
          <p className={styles.subHeader}>// Frontend Modules</p>
          <div ref={feRef} className={styles.feGrid}>
            {frontendProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                onSelect={handleSelect}
                index={i}
                inView={feVisible}
              />
            ))}
          </div>

          <GlowDivider />

          {/* Backend */}
          <div id="backend" style={{ marginTop: '-48px', paddingTop: '80px' }} />
          <p className={styles.subHeader}>// Backend Modules</p>
          <div ref={beRef} className={styles.beGrid}>
            {backendProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                onSelect={handleSelect}
                index={i}
                inView={beVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            allProjects={allProjects}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </>
  );
}
