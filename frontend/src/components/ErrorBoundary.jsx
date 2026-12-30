import { Component } from "react";

/** Shows a way out when a page crashes, or its code was replaced by a deploy. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error(error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="page page-top">
        <h1>This page didn&apos;t load</h1>
        <p className="mt-4">The site may have been updated. Reload to get the new version.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn mt-6">
          Reload
        </button>
      </div>
    );
  }
}
