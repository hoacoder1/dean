import { Navigate } from "react-router-dom";
import { message } from "antd";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();
  const [redirect, setRedirect] = useState(null);

  useEffect(() => {
    if (!user) {
      message.warning("Vui lòng đăng nhập để truy cập!");
      setRedirect("/login");
      return;
    }

    if (requiredRole && user.role !== requiredRole) {
      message.error("Bạn không có quyền truy cập trang này!");
      setRedirect("/");
      return;
    }
  }, [user, requiredRole]);

  if (redirect) {
    return <Navigate to={redirect} replace />;
  }

  return children;
};

export default ProtectedRoute;
