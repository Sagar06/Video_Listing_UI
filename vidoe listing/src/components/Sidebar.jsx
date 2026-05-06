import React from 'react';

const SidebarItem = ({ icon, label, active = false }) => (
  <div className={`sidebar-item ${active ? 'active' : ''}`}>
    <div className="sidebar-icon">
      {icon}
    </div>
    <span>{label}</span>
  </div>
);

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <SidebarItem 
        active 
        label="Home" 
        icon={<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg>} 
      />
      <SidebarItem 
        label="Shorts" 
        icon={<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-5.18l-1.79-.95L17.5 6.7c1.55-1.56 1.55-4.09 0-5.65-1.55-1.56-4.09-1.56-5.65 0L6.5 6.38l-1.32-.7c-1.39-.74-3.13-.21-3.87 1.18-.74 1.39-.21 3.13 1.18 3.87l1.79.95-1.52 1.82c-1.55 1.56-1.55 4.09 0 5.65 1.55 1.56 4.09 1.56 5.65 0l5.35-5.33 1.32.7c1.39.74 3.13.21 3.87-1.18.74-1.39.21-3.13-1.18-3.87z"></path></svg>} 
      />
      <SidebarItem 
        label="Subscriptions" 
        icon={<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M18.7 8.7H5.3V7h13.4v1.7zm-1.7-5H7v1.6h10V3.7zm3.3 8.3v6.7c0 1-.7 1.6-1.6 1.6H5.3c-1 0-1.6-.7-1.6-1.6V12c0-1 .7-1.7 1.6-1.7h13.4c1 0 1.6.8 1.6 1.7zm-1.6 0H5.3v6.7h13.4V12zm-8.4 5V13.7L15 15.4l-4.7 1.6z"></path></svg>} 
      />
      
      <div className="sidebar-divider"></div>
      
      <SidebarItem 
        label="Library" 
        icon={<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"></path></svg>} 
      />
      <SidebarItem 
        label="History" 
        icon={<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M11.9 3.75c-4.55 0-8.23 3.7-8.23 8.25H.92l3.57 3.57.04.13 3.7-3.7H5.55c0-3.51 2.85-6.37 6.35-6.37 3.51 0 6.37 2.85 6.37 6.37s-2.85 6.37-6.37 6.37c-1.62 0-3.1-.61-4.24-1.62l-1.32 1.32c1.44 1.44 3.42 2.3 5.56 2.3 4.55 0 8.23-3.7 8.23-8.25s-3.7-8.25-8.23-8.25zm-.1 3.5v5.04l4.13 2.45.64-1.05-3.41-2.02V7.25h-1.36z"></path></svg>} 
      />
    </aside>
  );
};

export default Sidebar;
