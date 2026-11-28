import React from 'react';
import { Menu, ArrowLeft, Sun, Moon, BookOpen, Layers } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface NavbarProps {
  onHomeClick: () => void;
  onOpenDrawer: () => void;
  onOpenAcademyClasses?: () => void;
  onOpenSolutionsPage?: () => void;
  activeView?: string;
  onOpenAccountancy?: () => void;
  onOpenQuizzes?: () => void;
  breadcrumbs?: BreadcrumbItem[];
  pageHeading?: string;
  onGoBack?: () => void;
  canGoBack?: boolean;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
  searchPlaceholder?: string;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onHomeClick,
  onOpenDrawer,
  onOpenAcademyClasses,
  onOpenSolutionsPage,
  onGoBack,
  canGoBack = false,
  isDarkMode = true,
  onToggleTheme
}) => {
  return (
    <header
      className="main-navbar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        minHeight: 'calc(60px + env(safe-area-inset-top, 0px))',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        background: isDarkMode 
          ? 'rgba(8, 12, 20, 0.85)' 
          : 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: isDarkMode 
          ? '1px solid rgba(255, 255, 255, 0.08)' 
          : '1px solid rgba(226, 232, 240, 0.9)',
        boxShadow: isDarkMode 
          ? '0 4px 20px -2px rgba(0, 0, 0, 0.5)' 
          : '0 4px 20px -2px rgba(0, 0, 0, 0.04)',
        transition: 'all 0.25s ease',
        userSelect: 'none'
      }}
    >
      <div 
        className="container navbar-inner" 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          gap: '12px',
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '8px 16px',
          flexWrap: 'nowrap'
        }}
      >
        {/* Left Section: [☰ Hamburger Menu] + [Logo with App Name] */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {/* Hamburger / Drawer Toggle or GoBack */}
          <button
            type="button"
            onClick={canGoBack && onGoBack ? onGoBack : onOpenDrawer}
            title={canGoBack ? "Go Back" : "Open Menu"}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
              border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#6366f1';
              e.currentTarget.style.borderColor = '#6366f1';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {canGoBack ? <ArrowLeft size={19} /> : <Menu size={20} />}
          </button>

          {/* Logo with App Name (NCERT by NextSem) */}
          <div
            onClick={onHomeClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              textDecoration: 'none',
              flexShrink: 0
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: isDarkMode ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' : '#ffffff',
                border: isDarkMode ? '1.5px solid rgba(99, 102, 241, 0.5)' : '1.5px solid rgba(79, 70, 229, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxShadow: isDarkMode ? '0 0 16px rgba(99, 102, 241, 0.35)' : '0 2px 10px rgba(79, 70, 229, 0.15)',
                flexShrink: 0
              }}
            >
              <img
                src={isDarkMode ? "/ncert-logo-dark.png" : "/ncert-logo-light.png"}
                alt="NCERT by NextSem Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>

            <div className="brand-logo-text" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', lineHeight: 1.15 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 900, fontSize: '1.22rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  NCERT
                </span>
                <span style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                  color: '#ffffff',
                  padding: '1px 6px',
                  borderRadius: '4px',
                  letterSpacing: '0.04em'
                }}>
                  PRO
                </span>
              </div>
              <span style={{ color: 'var(--accent-primary, #4f46e5)', fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '1px' }}>
                StudyGuide • NextSem
              </span>
            </div>
          </div>
        </div>

        {/* Center / Right Section: Quick Navigation Links + Theme Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Solutions Fast Link (Desktop/Tablet) */}
          {onOpenSolutionsPage && (
            <button
              type="button"
              onClick={onOpenSolutionsPage}
              className="nav-link-btn"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'none',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '8px',
                transition: 'all 0.15s ease'
              }}
            >
              <BookOpen size={15} />
              <span>Solutions</span>
            </button>
          )}

          {/* Academy Classes Fast Link (Desktop/Tablet) */}
          {onOpenAcademyClasses && (
            <button
              type="button"
              onClick={onOpenAcademyClasses}
              className="nav-link-btn"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'none',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '8px',
                transition: 'all 0.15s ease'
              }}
            >
              <Layers size={15} />
              <span>Academy</span>
            </button>
          )}

          {/* Theme Switcher Button */}
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isDarkMode ? '#f59e0b' : '#4f46e5',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
