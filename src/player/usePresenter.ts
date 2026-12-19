import {useEffect, useRef, useState} from 'react';

type PresenterWindow = {window: Window; container: HTMLElement; dispose: () => void};

export function usePresenter(keys: (event: KeyboardEvent) => void) {
  const current = useRef<PresenterWindow | null>(null);
  const [popup, setPopup] = useState<PresenterWindow | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const closeOnExit = () => current.current?.dispose();
    window.addEventListener('pagehide', closeOnExit);
    return () => {
      window.removeEventListener('pagehide', closeOnExit);
      closeOnExit();
    };
  }, []);

  function focus() {
    current.current?.window.focus();
  }

  function open() {
    if (current.current && !current.current.window.closed) {
      focus();
      return;
    }
    current.current?.dispose();
    const detached = window.open('', '_blank', 'popup,width=660,height=740,resizable=yes,scrollbars=yes');
    if (!detached || detached.closed) {
      setMessage('Allow pop-ups for this page, then try Presenter window again.');
      return;
    }

    const doc = detached.document;
    doc.documentElement.lang = document.documentElement.lang || 'en';
    doc.title = 'Presenter controls · Git & GitHub';
    const viewport = doc.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1';
    doc.head.append(viewport);
    for (const stylesheet of document.head.querySelectorAll('style, link[rel="stylesheet"]')) {
      doc.head.append(doc.importNode(stylesheet, true));
    }
    const closeWhenGone = () => { if (detached.closed) dispose(); };
    const poll = window.setInterval(closeWhenGone, 400);
    function dispose() {
      if (current.current?.window !== detached) return;
      current.current = null;
      window.clearInterval(poll);
      if (!detached.closed) {
        detached.removeEventListener('pagehide', dispose);
        detached.removeEventListener('keydown', keys);
        detached.close();
      }
      setPopup(null);
    }
    detached.addEventListener('pagehide', dispose);
    detached.addEventListener('keydown', keys);
    const connection = {window: detached, container: doc.body, dispose};
    current.current = connection;
    setMessage('');
    setPopup(connection);
  }

  return {popup, message, open, focus, close: () => current.current?.dispose()};
}
