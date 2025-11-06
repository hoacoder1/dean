import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductDetail from "./pages/ProductDetail";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import ForgotPassword from "./pages/ForgotPassword";
import AdminProducts from "./pages/AdminProduct";
import AdminBlog from "./pages/AdminBlog";
import Pay from "./pages/Pay";
import Success from "./pages/Success";
import ProtectedRoute from "./components/ProtectedRoute.js";
import NotFound from "./pages/Error";
import ChatWidget from "./components/Chat";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import Purchased from "./pages/Purchased/index.jsx";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext"; 
import ScrollToTop from "./components/ScrollToTop"; // ✅ thêm dòng này

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop /> {/* ✅ tự cuộn lên đầu khi đổi trang */}

          <Header />

          <Routes>
            {/* Người dùng */}
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/purchased" element={<Purchased />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />

            {/* ✅ Bắt buộc đăng nhập mới vào Pay */}
            <Route
              path="/pay"
              element={
                <ProtectedRoute>
                  <Pay />
                </ProtectedRoute>
              }
            />
            <Route path="/success" element={<Success />} />

            {/* Admin có phân quyền */}
            <Route
              path="/admin/product"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminProducts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/blog"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminBlog />
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </Router>

        <ChatWidget />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
