'use client';
import { useEffect } from 'react';

// Starts the app UI once, after the shell markup is in the page.
export default function Boot() {
  useEffect(() => {
    import('../lib/waka-app').then((m) => m.start());
  }, []);
  return null;
}
