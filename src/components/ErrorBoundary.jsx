import { Component } from 'react';

/**
 * Top-level error boundary.
 * Catches render/lifecycle errors in the route tree so a single broken
 * component (or a failed lazy-chunk load) doesn't blank the whole site.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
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
        <h1 style={{ fontSize: '1.5rem', fontWeight: 500 }}>Something went wrong.</h1>
        <p style={{ opacity: 0.7, maxWidth: '32rem' }}>
          An unexpected error interrupted the page. Reloading usually fixes it.
        </p>
        <button
          onClick={this.handleReload}
          style={{
            marginTop: '0.5rem',
            padding: '0.75rem 1.5rem',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.25)',
            background: 'transparent',
            color: '#fff',
            cursor: 'pointer',
            font: 'inherit',
          }}
        >
          Back to home
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
