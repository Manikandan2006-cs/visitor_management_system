import { useEffect, useState } from 'react';

export default function Navbar() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__badge-hole" aria-hidden="true" />
        <div>
          <p className="navbar__title">Front Desk</p>
          <p className="navbar__subtitle">Visitor Management</p>
        </div>
      </div>
      <div className="navbar__clock">
        <span className="navbar__date">
          {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
        <span className="navbar__time">
          {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
        </span>
      </div>
    </header>
  );
}
