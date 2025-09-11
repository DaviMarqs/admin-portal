import { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { useAuth } from "./contexts/AuthContext";
import AddressesPage from "./pages/Clients/Addresses";
import CreateClientPage from "./pages/Clients/Create";
import EditClientPage from "./pages/Clients/Edit";
import DashboardPage from "./pages/Dashboard";
import LoginPage from "./pages/Login";
import NotFoundPage from "./pages/NotFound";
import CreateUserPage from "./pages/Users/Create";

function PrivateRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/clients" replace /> : <LoginPage />
        }
      />
      <Route
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/clients" replace />} />
        <Route path="/clients" element={<DashboardPage />} />
        <Route path="/clients/new" element={<CreateClientPage />} />
        <Route path="/clients/:id/edit" element={<EditClientPage />} />
        <Route path="/clients/:id/addresses" element={<AddressesPage />} />
        <Route path="/users/new" element={<CreateUserPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
