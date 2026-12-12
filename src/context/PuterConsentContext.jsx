import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import puter from '@heyputer/puter.js';
import PuterConsentModal from '../components/PuterConsentModal';

const PuterConsentContext = createContext({
  requestPuterConsent: async () => false
});

const CONSENT_STORAGE_KEY = 'puter_ai_consent';

function isPuterSignedIn() {
  try {
    const auth = puter?.auth || (typeof window !== 'undefined' ? window.puter?.auth : null);
    return Boolean(auth?.isSignedIn?.());
  } catch {
    return false;
  }
}

function hasStoredConsent() {
  try {
    return typeof window !== 'undefined' && window.localStorage?.getItem(CONSENT_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function PuterConsentProvider({ children, onOpenPrivacyPolicy }) {
  const [isOpen, setIsOpen] = useState(false);
  const resolverRef = useRef(null);

  const requestPuterConsent = useCallback(() => {
    if (hasStoredConsent() || isPuterSignedIn()) {
      return Promise.resolve(true);
    }

    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }

    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setIsOpen(true);
    });
  }, []);

  const handleAccept = useCallback(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, 'true');
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    setIsOpen(false);
    if (resolverRef.current) {
      resolverRef.current(true);
      resolverRef.current = null;
    }
  }, []);

  const handleCancel = useCallback(() => {
    setIsOpen(false);
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }
  }, []);

  const handleReadPrivacy = useCallback(() => {
    setIsOpen(false);
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }
    if (onOpenPrivacyPolicy) {
      onOpenPrivacyPolicy();
    }
  }, [onOpenPrivacyPolicy]);

  return (
    <PuterConsentContext.Provider value={{ requestPuterConsent }}>
      {children}
      <PuterConsentModal
        isOpen={isOpen}
        onAccept={handleAccept}
        onCancel={handleCancel}
        onReadPrivacy={handleReadPrivacy}
      />
    </PuterConsentContext.Provider>
  );
}

export function usePuterConsent() {
  return useContext(PuterConsentContext);
}
