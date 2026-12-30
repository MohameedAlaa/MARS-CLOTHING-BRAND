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
      <div role="alert" className="page py-24">
        <h1 className="text-title">This page didn&apos;t load</h1>
        <p className="soft mt-3">There may be a newer version of the store. Reload to get it.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn-main mt-8">
          Reload
        </button>
      </div>
    );
  }
}
