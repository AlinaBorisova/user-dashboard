import { Navigate, Outlet } from "react-router";

export function ProtectedRoute() {
  const isAuthenticated = localStorage.getItem('isAuthenticated');

  return (
    <>
      {isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />}
    </>
  )
}