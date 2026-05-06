import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="icon-btn menu-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
        </button>
        <div className="logo">
          <svg viewBox="0 0 24 24" width="32" height="32" className="logo-icon">
            <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"></path>
            <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
          </svg>
          <span className="logo-text">PremiumTube</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <input type="text" placeholder="Search" className="search-input" />
          <button className="search-btn">
            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M20.87 20.17l-5.59-5.59C16.35 13.35 17 11.77 17 10c0-3.87-3.13-7-7-7s-7 3.13-7 7 3.13 7 7 7c1.77 0 3.35-.65 4.58-1.71l5.59 5.59.7-.71zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"></path></svg>
          </button>
        </div>
        <button className="icon-btn mic-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"></path><path fill="currentColor" d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"></path></svg>
        </button>
      </div>

      <div className="header-right">
        <button className="icon-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2zm3-7H3v12h14v-9h4v6h-4v2h6V7h-6V6zm-2 2v10H5V8h10z"></path></svg>
        </button>
        <button className="icon-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M10 20h4c0 1.1-.9 2-2 2s-2-.9-2-2zm10-2.65V19H4v-1.65l2-1.88v-5.15C6 7.4 7.56 5.1 10 4.34v-.34c0-1.1.9-2 2-2s2 .9 2 2v.34c2.44.76 4 3.06 4 5.98v5.15l2 1.88zM17 17v-6.68c0-3.04-1.84-5.11-5-5.11s-5 2.07-5 5.11V17h10z"></path></svg>
        </button>
        <div className="user-avatar">S</div>
      </div>
    </header>
  );
};

export default Header;
