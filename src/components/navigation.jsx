import { Link, Outlet } from "react-router-dom";

function Navigation() {
return (
<div>
<div style={{ 
  background: 'linear-gradient(135deg, #7981f9 0%, #d946ef 100%)',
  padding: '0',
  boxShadow: '0 12px 24px -4px rgba(168, 85, 247, 0.15)',
  position: 'sticky',
  top: 0,
  zIndex: 100
}}>
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h2 style={{ margin: '0 0 1.5rem 0', color: 'white', fontSize: '2.2rem', fontWeight: '800', textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>Price Checker App</h2>
    <nav style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
      <Link to="/" style={{
        color: 'white',
        fontWeight: '700',
        fontSize: '1.05rem',
        textDecoration: 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        borderBottom: '3px solid transparent',
        paddingBottom: '0.5rem',
        letterSpacing: '0.5px'
      }} 
      onMouseEnter={(e) => e.target.style.borderBottom = '3px solid white'}
      onMouseLeave={(e) => e.target.style.borderBottom = '3px solid transparent'}
      >Home</Link>
      <Link to="/price-checker" style={{
        color: 'white',
        fontWeight: '700',
        fontSize: '1.05rem',
        textDecoration: 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        borderBottom: '3px solid transparent',
        paddingBottom: '0.5rem',
        letterSpacing: '0.5px'
      }}
      onMouseEnter={(e) => e.target.style.borderBottom = '3px solid white'}
      onMouseLeave={(e) => e.target.style.borderBottom = '3px solid transparent'}
      >Price Checker</Link>
    </nav>
  </div>
</div>

<Outlet />
</div>
);
}

export default Navigation;