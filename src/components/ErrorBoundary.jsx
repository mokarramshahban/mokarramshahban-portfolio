import React from 'react';
import '../styles/ErrorBoundary.css';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      componentStack: '',
      showDevDetails: false
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
    if (info?.componentStack) {
      this.setState({ componentStack: info.componentStack });
    }
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      componentStack: '',
      showDevDetails: false
    });
  };

  handleGoHome = () => {
    this.handleRetry();
    if (this.props.onGoHome) {
      this.props.onGoHome();
    } else if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isAppLevel = this.props.level === 'app';
    const heading = isAppLevel ? 'Something unexpected happened' : 'This section hit a snag';

    const card = (
      <div className="eb-card" role="alert">
        <div className="eb-eyebrow">
          <span aria-hidden="true">⚡</span>
          <span>TEMPORARY GLITCH</span>
        </div>
        <h3 className="eb-title">{heading}</h3>
        <p className="eb-subtitle">
          Your session is safe. You can retry loading this view or head back to Home.
        </p>

        <div className="eb-actions">
          <button type="button" className="eb-btn-primary" onClick={this.handleRetry}>
            Try Again
          </button>
          <button type="button" className="eb-btn-secondary" onClick={this.handleGoHome}>
            Go to Home
          </button>
          {isAppLevel && (
            <button
              type="button"
              className="eb-btn-secondary"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          )}
        </div>

        {import.meta.env.DEV && this.state.error && (
          <div>
            <button
              type="button"
              className="eb-dev-toggle"
              onClick={() => this.setState((prev) => ({ showDevDetails: !prev.showDevDetails }))}
            >
              {this.state.showDevDetails ? 'Developer details ▴' : 'Developer details ▾'}
            </button>
            {this.state.showDevDetails && (
              <pre className="eb-dev-pre">
                {this.state.error?.message || String(this.state.error)}
                {this.state.componentStack}
              </pre>
            )}
          </div>
        )}
      </div>
    );

    if (isAppLevel) {
      return <div className="eb-root-wrapper">{card}</div>;
    }

    return card;
  }
}
