'use client';

import React, { useState, useEffect } from 'react';

export function ComplianceBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('kareet_privacy_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptConsent = () => {
    localStorage.setItem('kareet_privacy_consent', 'true');
    setIsVisible(false);
    // Initialize tracking scripts here now that we have consent
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-neutral-900 text-white p-4 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm">
          <p className="font-semibold mb-1">Privacy & Cookie Notice (GDPR/PDPL Compliant)</p>
          <p className="text-neutral-300">
            We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. 
            By clicking "Accept All", you consent to our use of cookies.
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <button 
            onClick={() => setIsVisible(false)}
            className="px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
          >
            Decline
          </button>
          <button 
            onClick={acceptConsent}
            className="px-6 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
