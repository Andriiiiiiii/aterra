import { Component } from "react";

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Failed to render ATERRA page:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="scene-error-fallback">
          <strong>ATERRA</strong>
          <p>Не удалось открыть страницу. Обновите её и повторите попытку.</p>
          <button type="button" onClick={() => window.location.reload()}>Обновить страницу</button>
        </main>
      );
    }

    return this.props.children;
  }
}
