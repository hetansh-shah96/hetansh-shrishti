import { Component, type ReactNode } from 'react'

/** Never leave guests on a blank screen: show a friendly card with a reload button instead. */
export class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err: unknown) { console.error('[app] screen crashed', err) }
  componentDidUpdate(prev: { resetKey?: string }) {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) this.setState({ failed: false })
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="mx-auto mt-24 max-w-sm rounded-3xl border border-line bg-paper p-6 text-center shadow-[0_18px_40px_-28px_rgba(18,56,47,.55)]">
        <p className="text-4xl">🪔</p>
        <h2 className="mt-2 font-display text-2xl text-ink">A tiny hiccup</h2>
        <p className="mt-2 text-sm text-muted">The app has a fresh update. Tap below to load it.</p>
        <button type="button" onClick={() => location.reload()} className="mt-4 rounded-full bg-action px-6 py-3 font-bold text-on-action">Reload</button>
      </div>
    )
  }
}
