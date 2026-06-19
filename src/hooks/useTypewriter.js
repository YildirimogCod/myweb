import { useState, useEffect, useRef } from 'react';

export default function useTypewriter(strings, typeSpeed = 80, deleteSpeed = 40, pauseMs = 2200) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [stringIndex, setStringIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = strings[stringIndex];

    const tick = () => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseMs);
          return;
        }
        timeoutRef.current = setTimeout(tick, typeSpeed);
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setStringIndex((i) => (i + 1) % strings.length);
          return;
        }
        timeoutRef.current = setTimeout(tick, deleteSpeed);
      }
    };

    timeoutRef.current = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(timeoutRef.current);
  }, [displayText, isDeleting, stringIndex, strings, typeSpeed, deleteSpeed, pauseMs]);

  return displayText;
}
