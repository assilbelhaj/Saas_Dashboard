import { Component, type ReactNode } from 'react'
import { NotFoundPage } from '../pages/NotFoundPage'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return <NotFoundPage />
    return this.props.children
  }
}

