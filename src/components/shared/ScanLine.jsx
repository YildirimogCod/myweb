import styles from './ScanLine.module.css';

export default function ScanLine({ duration = '2s', delay = '0s' }) {
  return (
    <div
      className={styles.scanLine}
      style={{ '--duration': duration, '--delay': delay }}
    />
  );
}
