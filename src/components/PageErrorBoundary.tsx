import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface PageErrorBoundaryProps {
  resetKey: string;
  children: React.ReactNode;
  onReload?: () => void;
}

interface PageErrorBoundaryState {
  hasError: boolean;
}

export class PageErrorBoundary extends React.Component<
  PageErrorBoundaryProps,
  PageErrorBoundaryState
> {
  state: PageErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): PageErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: PageErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleReload = (): void => {
    if (this.props.onReload) {
      this.props.onReload();
      return;
    }
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="max-w-xl mx-auto my-12 p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 shadow-sm text-center space-y-5"
        >
          <div className="w-12 h-12 mx-auto rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0b3b70]">
            <AlertCircle className="w-6 h-6" />
          </div>
          <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
            This page could not load. Please check your connection and try again.
          </p>
          <div>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white text-sm font-semibold transition shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload page</span>
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
