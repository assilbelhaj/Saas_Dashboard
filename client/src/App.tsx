import { BrowserRouter } from 'react-router-dom'
import { AnimatedRoutes } from './app/AnimatedRoutes'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Toasts } from './components/ui/Toasts'
import { AuthProvider } from './context/AuthContext'
import { NotificationsProvider } from './context/NotificationsContext'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './context/ToastContext'

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <NotificationsProvider>
              <BrowserRouter>
                <AnimatedRoutes />
                <Toasts />
              </BrowserRouter>
            </NotificationsProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
