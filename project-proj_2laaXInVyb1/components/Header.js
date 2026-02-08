function Header({ theme, toggleTheme }) {
  return (
    <header className="h-14 bg-[var(--bg-panel)] border-b border-[var(--border-color)] flex-shrink-0 z-30 relative transition-colors duration-200" data-name="header" data-file="components/Header.js">
      <div className="h-full px-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[var(--primary-color)] text-white flex items-center justify-center shadow-sm">
            <span className="icon-qr-code text-lg"></span>
          </div>
          <div>
              <h1 className="text-sm font-bold text-[var(--text-main)] leading-none">
                QR Corner Overlay
              </h1>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5 font-medium tracking-wide uppercase">
                Studio Edition
              </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
             <button 
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-element)] hover:text-[var(--text-main)] transition-colors"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
             >
                <span className={theme === 'dark' ? 'icon-sun w-5 h-5' : 'icon-moon w-5 h-5'}></span>
             </button>
             <div className="w-px h-6 bg-[var(--border-color)] mx-1"></div>
             <a href="https://trickle.so" target="_blank" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-element)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-color)] hover:border-indigo-500/30 transition-colors">
                <span className="icon-zap w-3 h-3"></span>
                <span>Powered by Trickle</span>
             </a>
        </div>
      </div>
    </header>
  );
}
