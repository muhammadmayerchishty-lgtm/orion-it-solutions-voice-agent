import React from 'react';

interface SvgPropBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface SvgPropBoundaryState {
  hasError: boolean;
}

/**
 * Isolates inline SVG horror props so a rendering error inside any single prop
 * degrades gracefully and can never crash the page.
 */
export class SvgPropBoundary extends React.Component<
  SvgPropBoundaryProps,
  SvgPropBoundaryState
> {
  constructor(props: SvgPropBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SvgPropBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(): void {
    // Graceful no-op; decorative horror SVG prop fails silently
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
