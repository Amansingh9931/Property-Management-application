import { Component } from "react";

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled application error", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="fatal-error">
        <section>
          <p className="auth-eyebrow">PROMA</p>
          <h1>We couldn’t load this page.</h1>
          <p>Your session is safe. Refresh the page to try again.</p>
          <button
            className="button button-primary"
            type="button"
            onClick={() => window.location.reload()}
          >
            Refresh page
          </button>
        </section>
      </main>
    );
  }
}
