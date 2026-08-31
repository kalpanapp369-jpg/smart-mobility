import { Component } from 'react';
import Button from '@/components/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'This page failed to render' };
  }

  componentDidCatch(error) {
    this.setState({ hasError: true, message: error?.message || 'This page failed to render' });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh items-center justify-center bg-neutral-50 px-4">
          <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-danger-600">Something went wrong</p>
            <h1 className="mt-2 text-2xl font-semibold text-neutral-900">This page failed to render</h1>
            <p className="mt-2 text-sm text-neutral-500">
              Reload the page. If it happens again, sign out from another tab or clear this site’s local data.
            </p>
            {import.meta.env.DEV && this.state.message && (
              <p className="mt-3 break-words rounded-xl bg-neutral-50 px-3 py-2 text-left text-xs text-neutral-600">
                {this.state.message}
              </p>
            )}
            <Button className="mt-6" onClick={() => window.location.reload()}>
              Reload RouteWise
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
