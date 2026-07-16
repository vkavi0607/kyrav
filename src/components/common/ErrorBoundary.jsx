import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] px-6 font-sans">
          <div className="max-w-md text-center space-y-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#8B7355] block">
              SYSTEM ERROR
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight">
              Something went wrong
            </h1>
            <p className="text-sm text-[#D4D4D4] leading-relaxed">
              We encountered an unexpected rendering error. Please try reloading the page, or return home.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 rounded-[18px] bg-[#8B7355] hover:bg-[#8B7355]/80 text-[#0A0A0A] font-semibold text-sm transition"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-6 py-3 rounded-[18px] bg-[#171717] border border-[#222222] hover:bg-[#222222] text-[#FAFAFA] font-semibold text-sm transition text-center"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
