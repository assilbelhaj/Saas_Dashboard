import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { RequireAuth } from '../components/routing/RequireAuth'
import { RequireRole } from '../components/routing/RequireRole'
import { AiInsightsPage } from '../pages/AiInsightsPage'
import { AlertsPage } from '../pages/AlertsPage'
import { AuditLogPage } from '../pages/AuditLogPage'
import { DashboardPage } from '../pages/DashboardPage'
import { IntegrationsPage } from '../pages/IntegrationsPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RegisterPage } from '../pages/RegisterPage'
import { ReportsPage } from '../pages/ReportsPage'
import { SettingsPage } from '../pages/SettingsPage'
import { UsersPage } from '../pages/UsersPage'

const Page = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.22, ease: 'easeOut' }}
    className="h-full"
  >
    {children}
  </motion.div>
)

export function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Navigate to="/app" replace />} />

        <Route
          path="/login"
          element={
            <Page>
              <LoginPage />
            </Page>
          }
        />
        <Route
          path="/register"
          element={
            <Page>
              <RegisterPage />
            </Page>
          }
        />

        <Route
          path="/app"
          element={
            <RequireAuth>
              <AppShell />
            </RequireAuth>
          }
        >
          <Route
            index
            element={
              <Page>
                <DashboardPage />
              </Page>
            }
          />
          <Route
            path="ai"
            element={
              <Page>
                <AiInsightsPage />
              </Page>
            }
          />
          <Route
            path="reports"
            element={
              <Page>
                <ReportsPage />
              </Page>
            }
          />
          <Route
            path="alerts"
            element={
              <Page>
                <AlertsPage />
              </Page>
            }
          />
          <Route
            path="audit"
            element={
              <Page>
                <AuditLogPage />
              </Page>
            }
          />
          <Route
            path="integrations"
            element={
              <Page>
                <IntegrationsPage />
              </Page>
            }
          />
          <Route
            path="users"
            element={
              <RequireRole role="admin">
                <Page>
                  <UsersPage />
                </Page>
              </RequireRole>
            }
          />
          <Route
            path="settings"
            element={
              <Page>
                <SettingsPage />
              </Page>
            }
          />
          <Route
            path="*"
            element={
              <Page>
                <NotFoundPage />
              </Page>
            }
          />
        </Route>

        <Route
          path="*"
          element={
            <Page>
              <NotFoundPage />
            </Page>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}
