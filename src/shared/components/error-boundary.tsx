import React from 'react';
import { ErrorScreen } from './error-screen';

type Props = { children: React.ReactNode };
type State = { hasError: boolean; error?: unknown };

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, error };
  }

  componentDidCatch(): void {
    // Can be extended for logging or error tracking
  }

  render(): React.ReactNode {
    if (!this.state.hasError) return this.props.children;
    return <ErrorScreen />;
  }
}


