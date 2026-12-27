import React from 'react';

interface HeaderProps {
  viewMode: 'mobile' | 'a4';
  setViewMode: (mode: 'mobile' | 'a4') => void;
  receiptLang: 'en' | 'km';
  setReceiptLang: (lang: 'en' | 'km') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onPrint: () => void;
  onSaveImage: () => void;
  onOpenSettings: () => void;
  onLoadSample: () => void;
  onClear: () => void;
  isSavingImage: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  setViewMode,
  receiptLang,
  setReceiptLang,
  theme,
  onToggleTheme,
  onPrint,
  onSaveImage,
  onOpenSettings,
  onLoadSample,
  onClear,
  isSavingImage,
}) => {
  return (
    <header className="app-topbar no-print">
      <div className="topbar-left">
        <div className="topbar-logo-badge">
          <span>🧾</span>
        </div>
        <div>
          <h1 className="topbar-title">Receipt & Invoice Studio</h1>
          <p className="topbar-subtitle">
            Free Receipt & Invoice Generator for Event & Audio-Visual Businesses
          </p>
        </div>
      </div>

      <div className="topbar-center">
        <div className="view-mode-toggle" role="tablist" aria-label="Document layout">
          <button
            type="button"
            className={`view-btn ${viewMode === 'mobile' ? 'active' : ''}`}
            onClick={() => setViewMode('mobile')}
            title="Mobile slip receipt view (390px)"
          >
            📱 Mobile Slip
          </button>
          <button
            type="button"
            className={`view-btn ${viewMode === 'a4' ? 'active' : ''}`}
            onClick={() => setViewMode('a4')}
            title="Standard A4 sheet layout"
          >
            📄 A4 Paper
          </button>
        </div>
      </div>

      <div className="topbar-right">
        <div className="view-mode-toggle" role="group" aria-label="Receipt template language">
          <button
            type="button"
            className={`view-btn ${receiptLang === 'en' ? 'active' : ''}`}
            onClick={() => setReceiptLang('en')}
            title="Use English labels on the receipt"
          >
            EN
          </button>
          <button
            type="button"
            className={`view-btn ${receiptLang === 'km' ? 'active' : ''}`}
            onClick={() => setReceiptLang('km')}
            title="Use Khmer labels on the receipt"
          >
            KM
          </button>
        </div>

        <button
          type="button"
          className="topbar-btn secondary"
          onClick={onLoadSample}
          title="Load default sample data"
        >
          ✨ Sample
        </button>
        <button
          type="button"
          className="topbar-btn secondary"
          onClick={onClear}
          title="Reset all form fields"
        >
          🧹 Clear
        </button>
        <button
          type="button"
          className="topbar-btn secondary"
          onClick={onOpenSettings}
          title="Customize Store & Company Details"
        >
          ⚙️ Settings
        </button>

        {/* Theme Mode Switch */}
        <button
          type="button"
          className={`theme-toggle-btn ${theme}`}
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={`Current theme is ${theme}. Click to switch theme`}
          role="switch"
          aria-checked={theme === 'dark'}
        >
          <span className="theme-toggle-track">
            <span className="theme-toggle-icon sun" aria-hidden="true">☀️</span>
            <span className="theme-toggle-icon moon" aria-hidden="true">🌙</span>
            <span className="theme-toggle-thumb" />
          </span>
          <span className="theme-toggle-text">
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </button>

        <button
          type="button"
          className="topbar-btn success"
          onClick={onSaveImage}
          disabled={isSavingImage}
          title="Download receipt as JPG image"
        >
          {isSavingImage ? '⏳ Saving...' : '🖼️ Save Image'}
        </button>
        <button
          type="button"
          className="topbar-btn primary"
          onClick={onPrint}
          title="Print or Save as PDF"
        >
          🖨️ Print / PDF
        </button>
      </div>
    </header>
  );
};
