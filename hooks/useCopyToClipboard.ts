import { useState, useCallback, useEffect } from 'react';

export const useCopyToClipboard = (timeout = 2000): [boolean, (text: string) => void] => {
  const [isCopied, setIsCopied] = useState(false);

  const copy = useCallback((text: string) => {
    if (!navigator.clipboard) {
      console.warn('Clipboard not supported');
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  }, []);

  useEffect(() => {
    // FIX: Use ReturnType<typeof setTimeout> for the timer variable type
    // to avoid NodeJS namespace errors in browser environments.
    let timer: ReturnType<typeof setTimeout>;
    if (isCopied) {
      timer = setTimeout(() => {
        setIsCopied(false);
      }, timeout);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [isCopied, timeout]);

  return [isCopied, copy];
};
