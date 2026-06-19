import styles from './HudCorner.module.css';

export default function HudCorner({ size = 20, color }) {
  const cssVars = {
    '--hud-size': `${size}px`,
    '--hud-color': color || 'var(--color-cyan)',
  };

  return (
    <div className={styles.corners} style={cssVars}>
      <span className={`${styles.corner} ${styles.topLeft}`} />
      <span className={`${styles.corner} ${styles.topRight}`} />
      <span className={`${styles.corner} ${styles.bottomLeft}`} />
      <span className={`${styles.corner} ${styles.bottomRight}`} />
    </div>
  );
}
