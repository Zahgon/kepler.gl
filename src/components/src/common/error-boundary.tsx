// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ErrorInfo} from 'react';
import console from 'global/console';

interface ErrorBoundaryProps {
  children?: React.ReactNode;
}
export default class ErrorBoundary extends React.Component<ErrorBoundaryProps> {
  static getDerivedStateFromError(error) {
      throw new Error("STUB");
  }
  state = {hasError: false};
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
      throw new Error("STUB");
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}
