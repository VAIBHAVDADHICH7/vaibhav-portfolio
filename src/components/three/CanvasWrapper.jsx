import React, { Component, Suspense, useEffect, useRef, useState } from 'react';

/**
 * Isolates WebGL failures so an unsupported GPU/context falls back gracefully.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function hasWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Performance-gated container for lazy-loaded React Three Fiber canvases.
 * - Defers WebGL initialization until near the viewport.
 * - Passes `isVisible` so scenes switch to demand/paused rendering offscreen.
 * - Respects `prefers-reduced-motion` and WebGL capability checks.
 */
export default function CanvasWrapper({
  children,
  fallback = null,
  className = '',
  enabled = true,
  eager = false
}) {
  const hostRef = useRef(null);
  const [canRender, setCanRender] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setCanRender(false);
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !hasWebGLSupport()) {
      setCanRender(false);
      return;
    }

    setCanRender(true);
  }, [enabled]);

  useEffect(() => {
    const node = hostRef.current;
    if (!node || !canRender) return;

    if (eager) {
      setHasEntered(true);
      setIsVisible(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visibleWithSize =
          entry.isIntersecting &&
          entry.boundingClientRect.width > 0 &&
          entry.boundingClientRect.height > 0;
        if (visibleWithSize) {
          setHasEntered(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { rootMargin: '160px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [canRender, eager]);

  return (
    <div ref={hostRef} className={className}>
      {canRender && hasEntered ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            {typeof children === 'function' ? children({ isVisible }) : children}
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
