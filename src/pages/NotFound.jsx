import { Link } from 'react-router-dom';
import RollingText from '../components/RollingText';

/**
 * 404 fallback for unmatched routes.
 */
const NotFound = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      background: '#0a0a0a',
      color: '#fff',
      textAlign: 'center',
      padding: '2rem',
    }}
  >
    <p style={{ letterSpacing: '0.25em', opacity: 0.6, fontSize: '0.85rem' }}>ERROR 404</p>
    <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 500 }}>Page not found</h1>
    <p style={{ opacity: 0.7, maxWidth: '32rem' }}>
      The page you're looking for doesn't exist or has moved.
    </p>
    <Link
      to="/"
      className="group"
      style={{
        marginTop: '0.5rem',
        padding: '0.75rem 1.5rem',
        borderRadius: '999px',
        border: '1px solid rgba(255,255,255,0.25)',
        color: '#fff',
      }}
    >
      <RollingText>Back to home</RollingText>
    </Link>
  </div>
);

export default NotFound;
