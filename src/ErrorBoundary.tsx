import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { failed: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('VASH BARBER CLUB render error:', error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#0d0d0e', color: '#ece6da', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          <div>
            <h1 style={{ color: '#b0915f', fontSize: 32, marginBottom: 12 }}>VASH BARBER CLUB</h1>
            <p>Не вдалося завантажити сторінку. Оновіть сайт або спробуйте пізніше.</p>
            <button onClick={() => window.location.reload()} style={{ marginTop: 20, padding: '12px 20px', background: '#b0915f', color: '#0d0d0e', fontWeight: 700 }}>Оновити сторінку</button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
