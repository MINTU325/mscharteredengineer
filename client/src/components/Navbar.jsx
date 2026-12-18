import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X
} from 'lucide-react';
import LinkedinIcon from './LinkedinIcon';
import LanguageToggle from './LanguageToggle';
import { NAV_MENU_CONFIG } from '../data/navbarConfig';

export default function Navbar({ onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [currentPath, setCurrentPath] = useState('/');
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [pointerLeft, setPointerLeft] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState('services');
  const lastScrollY = useRef(0);
  const hoverTimeoutRef = useRef(null);
  const navTriggerRefs = useRef({});

  const updatePointerPosition = useCallback((id) => {
    const triggerEl = navTriggerRefs.current[id];
    if (triggerEl && typeof window !== 'undefined') {
      const rect = triggerEl.getBoundingClientRect();
      setPointerLeft(Math.round(rect.left + rect.width / 2));
    }
  }, []);

  // Sync current pathname & route changes for active tab indicator
  useEffect(() => {
    const syncPath = () => {
      if (typeof window !== 'undefined') {
        setCurrentPath(window.location.pathname);
      }
    };
    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  // Keep dynamic pointer aligned if viewport resizes while mega-menu is open
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1200) {
        setMobileMenuOpen(false);
        if (activeMenuId) updatePointerPosition(activeMenuId);
      } else {
        setActiveMenuId(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, [activeMenuId, updatePointerPosition]);

  // Close mega-menu on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest('.header-wrapper')) {
        setActiveMenuId(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenuId(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Auto-hide header on downward scroll, reveal on upward scroll
  useEffect(() => {
    let ticking = false;
    lastScrollY.current = Math.max(
      0,
      window.pageYOffset || document.documentElement?.scrollTop || window.scrollY || 0
    );

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = Math.max(
            0,
            window.pageYOffset || document.documentElement?.scrollTop || window.scrollY || 0
          );
          const diff = currentScrollY - lastScrollY.current;

          if (mobileMenuOpen || activeMenuId) {
            setNavVisible(true);
          } else if (currentScrollY <= 50) {
            setNavVisible(true);
            lastScrollY.current = currentScrollY;
          } else if (diff > 8 && currentScrollY > 70) {
            setNavVisible(false);
            lastScrollY.current = currentScrollY;
          } else if (diff < -5) {
            setNavVisible(true);
            lastScrollY.current = currentScrollY;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
    };
  }, [mobileMenuOpen, activeMenuId]);

  const openMenu = (menuItem) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveMenuId(menuItem.id);
    updatePointerPosition(menuItem.id);
  };

  const scheduleCloseMenu = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 150);
  };

  const cancelCloseMenu = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const closeAllMenus = (href) => {
    setActiveMenuId(null);
    setMobileMenuOpen(false);
    if (href) setCurrentPath(href);
  };

  const isMenuActive = (item) => {
    if (activeMenuId === item.id) return true;
    if (item.href && currentPath === item.href) return true;
    if (Array.isArray(item.activeMatch)) {
      return item.activeMatch.some((prefix) => currentPath.includes(prefix));
    }
    return false;
  };

  const activeMenuConfig = NAV_MENU_CONFIG.find(
    (item) => item.id === activeMenuId && item.type === 'mega'
  );

  // Deduplicate links per menu item dynamically for mobile accordion
  const getMobileGroups = (item) => {
    if (item.columns && item.columns.length > 0) {
      const seen = new Set(
        item.columns.flatMap((col) => col.links.map((l) => l.href))
      );
      const extraFeatured = (item.featuredTiles || [])
        .filter((tile) => !seen.has(tile.href))
        .map((tile) => ({
          label: tile.title,
          href: tile.href,
          Icon: tile.Icon,
          badge: tile.tag
        }));

      const groups = item.columns.map((col) => ({
        id: col.id,
        heading: col.heading,
        links: col.links
      }));

      if (extraFeatured.length > 0) {
        groups.unshift({
          id: `${item.id}-featured`,
          heading: item.featuredHeading || 'Featured',
          links: extraFeatured
        });
      }
      return groups;
    }

    return [
      {
        id: `${item.id}-main`,
        heading: item.featuredHeading || item.label,
        links: (item.featuredTiles || []).map((t) => ({
          label: t.title,
          href: t.href,
          Icon: t.Icon,
          badge: t.tag
        }))
      }
    ];
  };

  return (
    <>
      <header
        className={`header-wrapper ${navVisible ? 'header-wrapper--visible' : 'header-wrapper--hidden'}`}
        onMouseLeave={scheduleCloseMenu}
        onMouseEnter={cancelCloseMenu}
      >
        {/* Top Credential & Contact Bar */}
        <div className="top-bar">
          <div className="container top-bar-inner">
            <div className="top-bar-left">
              <div className="top-bar-item" style={{ color: '#ffffff', fontSize: '0.80rem' }}>
                <ShieldCheck size={14} color="#fbbf24" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#ffffff', fontWeight: 700 }}>Chartered Engineer (India)</strong>{' '}
                  <span style={{ color: '#64748b' }}>|</span>{' '}
                  <span style={{ color: '#e2e8f0', fontWeight: 500 }}>Corporate Member of IEI</span>
                </span>
              </div>
              <div className="top-bar-item" style={{ color: '#e2e8f0', fontSize: '0.80rem' }}>
                <MapPin size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#ffffff', fontWeight: 600 }}>HQ: Jaipur (302019)</strong>{' '}
                  <span style={{ color: '#64748b' }}>|</span>{' '}
                  <span style={{ color: '#cbd5e1' }}>Pan-India Practice</span>
                </span>
              </div>
            </div>
            <div className="top-bar-right">
              <a
                href="tel:+919158658885"
                className="top-bar-item"
                style={{ color: '#ffffff', fontSize: '0.80rem', textDecoration: 'none' }}
              >
                <Phone size={13} color="#10b981" style={{ flexShrink: 0 }} />
                <strong style={{ color: '#ffffff', fontWeight: 700, letterSpacing: '0.02em' }}>
                  +91 91586 58885
                </strong>
              </a>
              <a
                href="mailto:ms.charteredengineer@gmail.com"
                className="top-bar-item"
                style={{ color: '#e2e8f0', fontSize: '0.80rem', textDecoration: 'none' }}
              >
                <Mail size={13} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span style={{ color: '#e2e8f0' }}>ms.charteredengineer@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/company/ms-chartered-engineers-valuers-technical-consultancy"
                target="_blank"
                rel="noopener noreferrer"
                className="top-bar-item"
                title="Official LinkedIn Company Page"
                style={{
                  color: '#38bdf8',
                  fontSize: '0.80rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <LinkedinIcon size={14} color="#38bdf8" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="container navbar-container">
          <div className="navbar-inner">
            {/* Brand Identity */}
            <a
              href="/"
              className="brand-logo"
              aria-label="KS Chartered Engineers – Homepage"
              onClick={() => closeAllMenus('/')}
            >
              <div className="gear-icon-wrapper" style={{ background: 'transparent', border: 'none' }}>
                <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="blueGear" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#1e40af" />
                    </linearGradient>
                  </defs>
                  <g className="spin-ring" style={{ transformOrigin: '50px 50px' }}>
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="url(#blueGear)"
                      strokeWidth="7"
                      strokeDasharray="14 9"
                      strokeLinecap="round"
                    />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="url(#blueGear)" strokeWidth="3" opacity="0.9" />
                  </g>
                  <circle cx="50" cy="50" r="26" fill="#040914" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="50" cy="50" r="20" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                  <text
                    x="50"
                    y="60.5"
                    fontFamily="system-ui, sans-serif"
                    fontWeight="900"
                    fontSize="28"
                    fill="#ffffff"
                    textAnchor="middle"
                    letterSpacing="1"
                  >
                    KS
                  </text>
                </svg>
              </div>
              <div>
                <div className="brand-title">
                  KS CHARTERED <span>ENGINEERS</span>
                </div>
                <div className="brand-subtitle">Valuers &amp; Technical Services</div>
              </div>
            </a>

            {/* Dynamic Desktop Navigation */}
            <nav className="nav-container" aria-label="Main navigation">
              <ul className="nav-links sc-nav-list">
                {NAV_MENU_CONFIG.map((item) => {
                  const active = isMenuActive(item);
                  const open = activeMenuId === item.id;

                  if (item.type === 'link') {
                    return (
                      <li key={item.id} onMouseEnter={() => setActiveMenuId(null)}>
                        <a
                          href={item.href}
                          onClick={() => closeAllMenus(item.href)}
                          className={`nav-link sc-nav-btn ${active ? 'is-route-active' : ''}`}
                        >
                          <span>{item.label}</span>
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.id}
                      className="nav-item-dropdown"
                      onMouseEnter={() => openMenu(item)}
                    >
                      <button
                        ref={(el) => {
                          navTriggerRefs.current[item.id] = el;
                        }}
                        type="button"
                        className={`nav-link nav-dropdown-trigger sc-nav-btn ${open ? 'is-open' : ''} ${active && !open ? 'is-route-active' : ''}`}
                        onClick={() => (open ? setActiveMenuId(null) : openMenu(item))}
                        aria-expanded={open}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={12}
                          className={`dropdown-chevron ${open ? 'rotate' : ''}`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Actions */}
            <div className="navbar-actions">
              <LanguageToggle />

              <button
                type="button"
                onClick={() => {
                  closeAllMenus();
                  onOpenQuote();
                }}
                className="btn btn-primary nav-btn desktop-nav-action"
                style={{ borderRadius: '6px', background: '#F58220', borderColor: '#F58220', fontWeight: 600 }}
              >
                <span>Request Quote</span>
                <ArrowRight size={12} />
              </button>

              <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>
        </div>

        {/* sc.bank.in Style Full-Width Mega-Menu with Dynamic White Pointer Caret */}
        {activeMenuConfig && (
          <>
            <div
              className="sc-mega-overlay"
              onClick={() => setActiveMenuId(null)}
              aria-hidden="true"
            />
            <div
              className="sc-mega-panel"
              role="region"
              aria-label={`${activeMenuConfig.label} navigation`}
              onMouseEnter={cancelCloseMenu}
            >
              {/* Dynamic White Caret Pointer aligned directly under hovered/active nav item */}
              {pointerLeft !== null && (
                <span
                  className="sc-mega-pointer"
                  style={{ left: `${pointerLeft}px` }}
                  aria-hidden="true"
                />
              )}

              <div className="container sc-mega-container">
                <div className="sc-drop-wrapper">
                  {/* Left 50%: Featured Tiles with Animated Hover Reveal */}
                  <div className="sc-drop-left">
                    <div className="sc-drop-label sc-drop-label--blue">
                      {activeMenuConfig.featuredHeading}
                    </div>

                    <div className="sc-tile-grid">
                      {(activeMenuConfig.featuredTiles || []).map((tile) => {
                        const TileIcon = tile.Icon;
                        return (
                          <a
                            key={tile.href + tile.title}
                            href={tile.href}
                            onClick={() => closeAllMenus(tile.href)}
                            className="sc-tile"
                          >
                            <div className="sc-tile-top">
                              <span className="sc-tile-icon">
                                {TileIcon && <TileIcon size={20} strokeWidth={1.75} color="#0473ea" />}
                              </span>
                              {tile.tag && <span className="sc-tile-tag">{tile.tag}</span>}
                            </div>

                            <div className="sc-tile-body">
                              <div className="sc-tile-title">{tile.title}</div>
                              <div className="sc-tile-desc">{tile.desc}</div>
                            </div>

                            <div className="sc-tile-hover-cta">
                              <span>Explore Service</span>
                              <ArrowRight size={14} strokeWidth={1.75} />
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right 50%: Categorized Text Columns with Animated Blue Underline */}
                  <div className="sc-drop-right">
                    <div
                      className="sc-drop-cols"
                      style={{
                        gridTemplateColumns: `repeat(${Math.max(1, (activeMenuConfig.columns || []).length)}, minmax(0, 1fr))`
                      }}
                    >
                      {(activeMenuConfig.columns || []).map((col) => (
                        <div key={col.id} className="sc-drop-col">
                          <div className="sc-drop-label">{col.heading}</div>
                          <ul className="sc-drop-list">
                            {col.links.map((link) => (
                              <li key={link.href + link.label}>
                                <a
                                  href={link.href}
                                  onClick={() => closeAllMenus(link.href)}
                                  className="sc-drop-link"
                                >
                                  <span>{link.label}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full-Width Bottom Action Strip (SC Bank Dashed View-All + Direct Quote CTA) */}
                {activeMenuConfig.bottomAction && (
                  <div className="sc-drop-bottom">
                    <a
                      href={activeMenuConfig.bottomAction.linkHref}
                      onClick={() => closeAllMenus(activeMenuConfig.bottomAction.linkHref)}
                      className="sc-drop-btn-dashed"
                    >
                      <span>{activeMenuConfig.bottomAction.linkLabel}</span>
                      <ArrowRight size={14} />
                    </a>

                    <div className="sc-drop-bottom-right">
                      <a href="tel:+919158658885" className="sc-drop-tel">
                        <Phone size={14} />
                        <span>+91 91586 58885</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          const topic = activeMenuConfig.bottomAction.quoteTopic;
                          closeAllMenus();
                          onOpenQuote(topic);
                        }}
                        className="sc-drop-btn-cta"
                      >
                        <span>{activeMenuConfig.bottomAction.ctaLabel}</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Dynamic Mobile Hamburger Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'mobile-drawer--open' : ''}`}>
          <div className="mobile-drawer-links">
            {NAV_MENU_CONFIG.map((item) => {
              if (item.type === 'link') {
                const DirectIcon = item.Icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => closeAllMenus(item.href)}
                    className="mobile-drawer-link sc-mobile-direct"
                  >
                    {DirectIcon && <DirectIcon size={16} color="#38bdf8" />}
                    <span>{item.label}</span>
                  </a>
                );
              }

              const isOpen = openMobileGroup === item.id;
              const groups = getMobileGroups(item);

              return (
                <div key={item.id} className="sc-mobile-group">
                  <button
                    type="button"
                    onClick={() => setOpenMobileGroup(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="mobile-drawer-link sc-mobile-accordion-btn"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={15}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div className="sc-mobile-panel">
                      {groups.map((grp) => (
                        <div key={grp.id} className="sc-mobile-subblock">
                          <div className="sc-mobile-sublabel">{grp.heading}</div>
                          {grp.links.map((link) => {
                            const LinkIcon = link.Icon;
                            return (
                              <a
                                key={link.href + link.label}
                                href={link.href}
                                onClick={() => closeAllMenus(link.href)}
                                className="mobile-drawer-link sc-mobile-sublink"
                              >
                                {LinkIcon && <LinkIcon size={14} color="#38bdf8" />}
                                <span>{link.label}</span>
                                {link.badge && <span className="sc-mobile-badge">{link.badge}</span>}
                              </a>
                            );
                          })}
                        </div>
                      ))}

                      {item.bottomAction && (
                        <a
                          href={item.bottomAction.linkHref}
                          onClick={() => closeAllMenus(item.bottomAction.linkHref)}
                          className="mobile-drawer-link sc-mobile-footer-link"
                        >
                          <span>{item.bottomAction.linkLabel}</span>
                          <ArrowRight size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mobile-drawer-divider" />

          <div className="mobile-drawer-ctas">
            <LanguageToggle isMobile={true} onToggleCallback={() => setMobileMenuOpen(false)} />

            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                onOpenQuote();
              }}
              className="btn btn-primary mobile-cta-btn"
              style={{ borderRadius: '8px', background: '#F58220', borderColor: '#F58220', fontWeight: 600 }}
            >
              <ArrowRight size={18} />
              <span>Request Quote / Valuation</span>
            </button>
          </div>
        </div>
      </header>
      <div className="header-spacer" aria-hidden="true" />
    </>
  );
}
