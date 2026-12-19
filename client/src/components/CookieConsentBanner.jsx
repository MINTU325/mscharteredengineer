import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';

export default function CookieConsentBanner({ onNavigate }) {
  const [isVisible, setIsVisible] = useState(false);
  const [optionalChecked, setOptionalChecked] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ks_dpdp_consent');
      if (!saved) {
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
      }
      const parsed = JSON.parse(saved);
      const ageInDays = (Date.now() - (parsed.timestamp || 0)) / (1000 * 60 * 60 * 24);
      if (ageInDays > 180) {
        setIsVisible(true);
      } else {
        setOptionalChecked(!!parsed.optional);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const saveConsent = (isOptionalAllowed) => {
    const consentObj = {
      timestamp: Date.now(),
      choice: isOptionalAllowed ? 'accepted_optional' : 'rejected_optional',
      necessary: true,
      optional: isOptionalAllowed,
      version: 'dpdp_2023_v1'
    };
    try {
      localStorage.setItem('ks_dpdp_consent', JSON.stringify(consentObj));
      window.dispatchEvent(new CustomEvent('ks_cookie_consent_updated', { detail: consentObj }));

      fetch('/api/dpdp/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          choice: consentObj.choice,
          necessary: true,
          optional: isOptionalAllowed,
          version: 'dpdp_2023_v1'
        })
      }).catch((err) => {
        console.debug('DPDP Consent backend logging skipped or offline:', err);
      });
    } catch (e) {
      console.warn('Storage error for cookie consent:', e);
    }
    setOptionalChecked(isOptionalAllowed);
    setIsVisible(false);
    setShowManageModal(false);
  };

  const handleAcceptAll = () => saveConsent(true);
  const handleRejectAll = () => saveConsent(false);
  const handleSaveManage = () => saveConsent(optionalChecked);

  useEffect(() => {
    const handleReopen = () => {
      setIsVisible(true);
    };
    window.addEventListener('ks_open_cookie_banner', handleReopen);
    return () => window.removeEventListener('ks_open_cookie_banner', handleReopen);
  }, []);

  const goPolicy = (path, e) => {
    if (onNavigate) {
      e.preventDefault();
      setIsVisible(false);
      setShowManageModal(false);
      onNavigate(path);
    }
  };

  return (
    <>
      <style>{`
        .ks-cookie-backdrop {
          position: fixed;
          inset: 0;
          z-index: 99998;
          background: rgba(8, 15, 30, 0.18);
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
          padding: 28px 46px 36px 20px;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
        }

        .ks-cookie-backdrop--center {
          align-items: center;
          justify-content: center;
          padding: 28px 20px;
          background: rgba(8, 15, 30, 0.34);
        }

        /* Tall Portrait Right-Docked Frame + Dual Flowing Square Wave */
        .ks-cookie-wave-frame {
          position: relative;
          width: 100%;
          max-width: 392px;
          padding: 0;
          background: transparent;
          border: none;
        }

        .ks-cookie-wave-frame--wide {
          max-width: 500px;
        }

        .ks-cookie-wave-frame::before,
        .ks-cookie-wave-frame::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 8px;
          border: 1.5px solid rgba(147, 197, 253, 0.88);
          background: rgba(255, 255, 255, 0.08);
          box-shadow:
            0 0 18px rgba(56, 189, 248, 0.18),
            inset 0 0 0 1px rgba(255, 255, 255, 0.28);
          pointer-events: none;
          z-index: 1;
          will-change: top, right, bottom, left, opacity;
          animation: ksCookieSquareWave 1.6s linear infinite;
        }

        .ks-cookie-wave-frame::after {
          animation-delay: 0.8s;
        }

        @keyframes ksCookieSquareWave {
          0% {
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            border-radius: 8px;
            opacity: 0.92;
          }
          65% {
            top: -32px;
            right: -32px;
            bottom: -32px;
            left: -32px;
            border-radius: 12px;
            opacity: 0.48;
          }
          100% {
            top: -50px;
            right: -50px;
            bottom: -50px;
            left: -50px;
            border-radius: 14px;
            opacity: 0;
          }
        }

        .ks-cookie-card {
          position: relative;
          z-index: 2;
          background: #f2f2f0;
          border: 1px solid #93c5fd;
          border-top: 3px solid #006fcf;
          border-radius: 8px;
          box-shadow:
            0 20px 48px rgba(2, 12, 32, 0.34),
            0 0 0 1px rgba(255, 255, 255, 0.88) inset;
          color: #262626;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: calc(100vh - 68px);
        }

        .ks-cookie-scroll {
          padding: 22px 18px 18px 22px;
          height: min(440px, calc(100vh - 210px));
          overflow-y: auto;
          background: #f2f2f0;
          scrollbar-width: thin;
          scrollbar-color: #b8b8b5 #e6e6e3;
        }

        .ks-cookie-scroll::-webkit-scrollbar {
          width: 7px;
        }

        .ks-cookie-scroll::-webkit-scrollbar-track {
          background: #eaeae8;
          border-radius: 4px;
          margin: 8px 0;
        }

        .ks-cookie-scroll::-webkit-scrollbar-thumb {
          background: #c4c4c2;
          border-radius: 4px;
        }

        .ks-cookie-title {
          margin: 0 0 14px 0;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.25;
          color: #1f2937;
          letter-spacing: -0.01em;
        }

        .ks-cookie-p {
          margin: 0 0 14px 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: #262626;
        }

        .ks-cookie-p:last-child {
          margin-bottom: 0;
        }

        .ks-cookie-link {
          color: #006fcf;
          text-decoration: none;
          font-weight: 500;
        }

        .ks-cookie-link:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .ks-cookie-footer {
          padding: 14px 24px 18px;
          background: #f2f2f0;
          border-top: 1px solid #dededc;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ks-cookie-btn-group {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
        }

        .ks-cookie-btn-text {
          background: transparent;
          border: none;
          padding: 8px 4px;
          color: #006fcf;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .ks-cookie-btn-text:hover {
          color: #00529b;
        }

        .ks-cookie-btn-outline {
          height: 38px;
          padding: 0 16px;
          background: #ffffff;
          color: #006fcf;
          border: 1.5px solid #006fcf;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }

        .ks-cookie-btn-outline:hover {
          background: #eff6ff;
        }

        .ks-cookie-btn-primary {
          height: 38px;
          padding: 0 18px;
          background: #006fcf;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }

        .ks-cookie-btn-primary:hover {
          background: #0056a3;
        }

        /* Minimized Trigger Pill */
        .ks-cookie-fab {
          position: fixed;
          bottom: 14px;
          left: 14px;
          z-index: 9998;
          background: #ffffff;
          color: #0f172a;
          border: 1.5px solid rgba(0, 111, 207, 0.38);
          border-radius: 8px;
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);
          transition: border-color 0.16s ease, box-shadow 0.16s ease;
        }

        .ks-cookie-fab:hover {
          border-color: #006fcf;
          box-shadow: 0 6px 18px rgba(0, 111, 207, 0.22);
        }

        /* Manage Modal Category Boxes */
        .ks-cookie-cat {
          padding: 14px 16px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          background: #ffffff;
        }

        .ks-cookie-scroll--auto {
          height: auto;
          max-height: min(520px, calc(100vh - 180px));
        }

        @media (max-width: 640px) {
          .ks-cookie-backdrop {
            align-items: center;
            justify-content: center;
            padding: 20px 18px;
          }
          .ks-cookie-scroll {
            height: min(380px, calc(100vh - 230px));
            padding: 18px 16px 14px 18px;
          }
          .ks-cookie-scroll--auto {
            height: auto;
            max-height: calc(100vh - 210px);
          }
          .ks-cookie-footer {
            padding: 12px 18px 16px;
            flex-direction: column;
            align-items: stretch;
          }
          .ks-cookie-btn-group {
            margin-left: 0;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
          .ks-cookie-btn-text {
            text-align: center;
          }
        }
      `}</style>

      {!isVisible && !showManageModal && (
        <button
          type="button"
          onClick={() => setIsVisible(true)}
          title="Privacy & Cookie Preferences (DPDP Act 2023)"
          aria-label="Privacy and Cookie Preferences"
          className="ks-cookie-fab"
        >
          <Cookie size={14} strokeWidth={1.75} color="#006fcf" />
          <span>Cookies</span>
        </button>
      )}

      {/* Main American Express Style Cookie Consent Modal */}
      {isVisible && !showManageModal && (
        <div className="ks-cookie-backdrop" role="dialog" aria-modal="true" aria-labelledby="ks-cookie-heading">
          <div className="ks-cookie-wave-frame">
            <div className="ks-cookie-card">
              <div className="ks-cookie-scroll">
                <h2 id="ks-cookie-heading" className="ks-cookie-title">
                  Our Use of Cookies
                </h2>

                <p className="ks-cookie-p">
                  KS Chartered Engineers uses cookies on this website and its engineering service portals to ensure proper performance and security and to provide you with the services you have requested (strictly necessary cookies). We also wish to use cookies to remember your preferences, understand how you use this website, and improve our valuation tools and technical guides (functional and analytical cookies).
                </p>

                <p className="ks-cookie-p">
                  By clicking &ldquo;Accept All&rdquo;, you consent to the use of optional cookies for the purposes set out in our{' '}
                  <a href="/cookie-policy" onClick={(e) => goPolicy('/cookie-policy', e)} className="ks-cookie-link">
                    Cookie Policy
                  </a>
                  . By clicking &ldquo;Reject All&rdquo;, only strictly necessary cookies (<code>ks_dpdp_consent</code>) will be placed—continuing to browse does not imply consent, and rejecting optional cookies will not block site access.
                </p>

                <p className="ks-cookie-p">
                  You can manage your preferences by clicking &ldquo;Manage Preferences&rdquo; below. To review your statutory rights under India&rsquo;s <strong>DPDP Act 2023</strong> or change choices anytime, see our{' '}
                  <a href="/cookie-policy" onClick={(e) => goPolicy('/cookie-policy', e)} className="ks-cookie-link">
                    Cookie Policy
                  </a>{' '}
                  and{' '}
                  <a href="/privacy-policy" onClick={(e) => goPolicy('/privacy-policy', e)} className="ks-cookie-link">
                    Privacy Notice
                  </a>
                  .
                </p>

                <p className="ks-cookie-p">
                  <strong>Note:</strong> Cookie choices made on this website apply specifically to <strong>KS Chartered Engineers &amp; Valuers</strong> web portals and interactive calculators. We do not place third-party advertising or cross-site tracking cookies.
                </p>

                <p className="ks-cookie-p">
                  <strong>Strictly Necessary Storage:</strong> Stores your consent timestamp and category choice in <code>ks_dpdp_consent</code> (valid for 180 days) and logs verifiable DPDP Act 2023 consent telemetry for audit compliance.
                </p>
              </div>

              <div className="ks-cookie-footer">
                <button
                  type="button"
                  onClick={() => setShowManageModal(true)}
                  className="ks-cookie-btn-text"
                >
                  Manage Preferences
                </button>

                <div className="ks-cookie-btn-group">
                  <button
                    type="button"
                    onClick={handleRejectAll}
                    className="ks-cookie-btn-outline"
                  >
                    Reject All
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="ks-cookie-btn-primary"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Granular Preferences Modal */}
      {showManageModal && (
        <div className="ks-cookie-backdrop ks-cookie-backdrop--center" role="dialog" aria-modal="true" aria-labelledby="ks-cookie-pref-heading">
          <div className="ks-cookie-wave-frame ks-cookie-wave-frame--wide">
            <div className="ks-cookie-card">
              <div className="ks-cookie-scroll ks-cookie-scroll--auto">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={20} color="#006fcf" />
                    <h2 id="ks-cookie-pref-heading" className="ks-cookie-title" style={{ margin: 0 }}>
                      Cookie &amp; Privacy Preferences
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowManageModal(false)}
                    aria-label="Close preferences"
                    style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '4px' }}
                  >
                    <X size={20} />
                  </button>
                </div>

                <p className="ks-cookie-p">
                  Under India&rsquo;s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong>, you may customize or withdraw consent for optional analytics processing at any time without penalty.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="ks-cookie-cat">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '14px', color: '#111827' }}>1. Strictly Necessary Cookies</strong>
                      <span style={{ fontSize: '11.5px', fontWeight: 600, background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '4px' }}>
                        Always Active
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#4b5563', lineHeight: 1.55 }}>
                      Essential for basic navigation, security, and saving your privacy preference (<code>ks_dpdp_consent</code>) for 6 months.
                    </p>
                  </div>

                  <div className="ks-cookie-cat">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '14px', color: '#111827' }}>2. Analytics &amp; Calculator Telemetry</strong>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '12.5px', fontWeight: 600, color: '#006fcf' }}>
                        <input
                          type="checkbox"
                          checked={optionalChecked}
                          onChange={(e) => setOptionalChecked(e.target.checked)}
                          style={{ accentColor: '#006fcf', width: '16px', height: '16px', cursor: 'pointer' }}
                        />
                        <span>{optionalChecked ? 'Enabled' : 'Off'}</span>
                      </label>
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#4b5563', lineHeight: 1.55 }}>
                      Optional performance analytics and interactive valuation calculators. Never linked to your inquiry details or used for ads.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ks-cookie-footer">
                <a
                  href="/data-privacy-rights"
                  onClick={(e) => goPolicy('/data-privacy-rights', e)}
                  className="ks-cookie-link"
                  style={{ fontSize: '13px' }}
                >
                  Data Principal Rights
                </a>

                <div className="ks-cookie-btn-group">
                  <button
                    type="button"
                    onClick={handleRejectAll}
                    className="ks-cookie-btn-outline"
                  >
                    Reject All
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveManage}
                    className="ks-cookie-btn-primary"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
