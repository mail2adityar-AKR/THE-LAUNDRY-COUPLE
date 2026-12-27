import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FBFD] px-6 text-center text-[#243342]">
          <h1 className="font-display text-2xl font-bold text-[#12355B]">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#526475]">
            Please refresh the page to continue browsing THE LAUNDRY COUPLE.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-[#12355B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2744]"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
