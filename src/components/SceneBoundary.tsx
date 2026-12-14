import { Component, type ReactNode } from "react";

/** Swaps a WebGL scene for its static fallback if the renderer or scene code throws. */
export default class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
