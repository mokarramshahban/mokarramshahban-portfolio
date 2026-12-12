import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import puter from '@heyputer/puter.js';
import PuterConsentModal from '../components/PuterConsentModal';
import { usePersonalization } from './PersonalizationContext';

const PuterConsentContext = createContext({
  requestPuterConsent: async () => false,
  isPuterSignedIn: false,
  puterUser: null,
  signOutPuter: async () => {},
  signInWithPuter: async () => false,
  refreshPuterAuthState: async () => {}
});

const CONSENT_STORAGE_KEY = 'puter_ai_consent';

function getPuterAuth() {
  try {
    return puter?.auth || (typeof window !== 'undefined' ? window.puter?.auth : null);
  } catch {
    return null;
  }
}

function checkPuterSignedIn() {
  try {
    const auth = getPuterAuth();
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
  const { activePersona, overridePersona, resetPersona, trackInteraction } = usePersonalization();
  const [isOpen, setIsOpen] = useState(false);
  const [isPuterSignedIn, setIsPuterSignedIn] = useState(() => checkPuterSignedIn());
  const [puterUser, setPuterUser] = useState(null);
  const resolverRef = useRef(null);
  const prevSignedInRef = useRef(false);
  const autoAppliedAiThemeRef = useRef(false);

  const refreshPuterAuthState = useCallback(async () => {
    const signedIn = checkPuterSignedIn();
    setIsPuterSignedIn(signedIn);
    if (signedIn) {
      try {
        const auth = getPuterAuth();
        const user = await auth?.getUser?.();
        setPuterUser(user || null);
      } catch {
        setPuterUser(null);
      }
    } else {
      setPuterUser(null);
    }
  }, []);

  useEffect(() => {
    refreshPuterAuthState();

    const handleFocus = () => {
      refreshPuterAuthState();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [refreshPuterAuthState]);

  // Auto-switch Adaptive Theme to AI Mode when Puter.js signs in
  useEffect(() => {
    const wasSignedIn = prevSignedInRef.current;
    prevSignedInRef.current = isPuterSignedIn;

    if (isPuterSignedIn && !wasSignedIn) {
      let existingOverride = null;
      try {
        existingOverride = sessionStorage.getItem('portfolio_persona_override');
      } catch {
        existingOverride = null;
      }

      if (!existingOverride) {
        overridePersona('ai');
        trackInteraction('Puter.js AI');
        autoAppliedAiThemeRef.current = true;
      }
    }
  }, [isPuterSignedIn, overridePersona, trackInteraction]);

  const requestPuterConsent = useCallback(() => {
    if (hasStoredConsent() || checkPuterSignedIn()) {
      refreshPuterAuthState();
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
  }, [refreshPuterAuthState]);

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
    refreshPuterAuthState();
  }, [refreshPuterAuthState]);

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

  const signOutPuter = useCallback(async () => {
    try {
      const auth = getPuterAuth();
      await auth?.signOut?.();
    } catch {
      // Ignore sign-out errors
    }
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
    setIsPuterSignedIn(false);
    setPuterUser(null);
    if (autoAppliedAiThemeRef.current && activePersona === 'ai') {
      resetPersona();
    }
    autoAppliedAiThemeRef.current = false;
  }, [activePersona, resetPersona]);

  const signInWithPuter = useCallback(async () => {
    const allowed = await requestPuterConsent();
    if (!allowed) return false;

    try {
      const auth = getPuterAuth();
      if (auth?.signIn) {
        await auth.signIn();
      }
    } catch {
      // Ignore sign-in cancellation or popup errors
    }

    await refreshPuterAuthState();
    return checkPuterSignedIn();
  }, [requestPuterConsent, refreshPuterAuthState]);

  return (
    <PuterConsentContext.Provider
      value={{
        requestPuterConsent,
        isPuterSignedIn,
        puterUser,
        signOutPuter,
        signInWithPuter,
        refreshPuterAuthState
      }}
    >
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
