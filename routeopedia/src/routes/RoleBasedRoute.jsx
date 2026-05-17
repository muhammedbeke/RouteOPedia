import { Navigate, useLocation } from "react-router-dom";
import { getAuthState, hasAnyRole } from "../Utility/authUtility";
function RoleBasedRoute({ children, allowedRoles }) {
  const { isAuthenticated, currentUser } = getAuthState();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} />;
  }
  if (!hasAnyRole(allowedRoles)) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1 className="text-danger">Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <div className="alert alert-warning d-inline-block">
          <p className="mb-1">
            Your role: <strong>{currentUser?.role || "Guest"}</strong>
          </p>
          <p className="mb-0">
            Required roles: <strong>{allowedRoles.join(", ")}</strong>
          </p>
        </div>
        <br />
        <button
          onClick={() => window.history.back()}
          className="btn btn-secondary mt-3"
        >
          Go Back
        </button>
      </div>
    );
  }
  return children;
}

export default RoleBasedRoute;
