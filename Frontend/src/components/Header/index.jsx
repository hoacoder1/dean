import { useState } from "react";
import {
  Layout,
  Menu,
  Button,
  Drawer,
  Space,
  Badge,
  Dropdown,
} from "antd";
import {
  MenuOutlined,
  ShoppingCartOutlined,
  HomeOutlined,
  AppstoreOutlined,
  LoginOutlined,
  UserAddOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  ReadOutlined
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext"; // ✅ lấy user từ context
import "./Header.scss";

const { Header } = Layout;

function AppHeader() {
  const [open, setOpen] = useState(false);
  const { cartItems } = useCart();
  const { user, isLoggedIn, logout } = useAuth(); // ✅ context login/logout
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
    setOpen(false);
  };

  const handleMenuClick = (path) => {
    navigate(path);
    setOpen(false);
  };

  const selectedKey = location.pathname;

  // =====================
  // MENU DESKTOP
  // =====================
  const menuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Trang chủ",
      onClick: () => handleMenuClick("/"),
    },
    {
      key: "/product",
      icon: <AppstoreOutlined />,
      label: "Sản phẩm",
      onClick: () => handleMenuClick("/product"),
    },
    {
      key: "/blog",
      icon: <ReadOutlined />,
      label: "Blog",
      onClick: () => handleMenuClick("/blog"),
    },
    {
      key: "/cart",
      icon: (
        <Badge
          count={cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0)}
          size="small"
          color="orange"
          offset={[5, -2]}
        >
          <ShoppingCartOutlined id="cart-icon" className="cart-icon" style={{ fontSize: 20 }} />
        </Badge>
      ),
      label: "Giỏ hàng",
      onClick: () => handleMenuClick("/cart"),
    },
    ...(user?.role === "admin"
      ? [
        {
          key: "admin",
          icon: <SettingOutlined />,
          label: "Quản trị",
          children: [
            {
              key: "/admin/product",
              label: "Quản lý sản phẩm",
              onClick: () => handleMenuClick("/admin/product"),
            },
            {
              key: "/admin/blog",
              label: "Quản lý blog",
              onClick: () => handleMenuClick("/admin/blog"),
            },
          ],
        },
      ]
      : []),
  ];

  // =====================
  // MENU NGƯỜI DÙNG
  // =====================
  const userMenu = {
    items: [
      {
        key: "/purchased",
        icon: <ShoppingCartOutlined />,
        label: "Sản phẩm đã mua",
        onClick: () => navigate("/purchased"),
      },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Đăng xuất",
        onClick: handleLogout,
      },
    ],
  };

  // =====================
  // MENU MOBILE (DRAWER)
  // =====================
  const mobileItems = [
    { key: "/", icon: <HomeOutlined />, label: "Trang chủ" },
    { key: "/product", icon: <AppstoreOutlined />, label: "Sản phẩm" },
    { key: "/blog", icon: <ReadOutlined />, label: "Blog" }, // ✅ thêm dòng này
    { key: "/cart", icon: <ShoppingCartOutlined />, label: "Giỏ hàng" },
    ...(user?.role === "admin"
      ? [
        {
          key: "admin",
          icon: <SettingOutlined />,
          label: "Quản trị",
          children: [
            { key: "/admin/product", label: "Quản lý sản phẩm" },
            { key: "/admin/blog", label: "Quản lý blog" },
          ],
        },
      ]
      : []),
  ];


  return (
    <Header
      className="header-container"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        width: "100%",
        background: "#fff",
        boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      {/* Logo */}
      <div
        className="logo"
        style={{ fontWeight: "bold", fontSize: 20, cursor: "pointer" }}
        onClick={() => handleMenuClick("/")}
      >
        AnimeStore
      </div>

      {/* MENU DESKTOP */}
      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={menuItems}
        className="menu-desktop"
        style={{
          flex: 1,
          justifyContent: "center",
          borderBottom: "none",
          minWidth: 0,
        }}
      />

      {/* USER / AUTH BUTTONS */}
      <Space className="auth-buttons">
        {isLoggedIn ? (
          <Dropdown menu={userMenu} placement="bottomRight">
            <Button type="link" icon={<UserOutlined />}>
              {user.displayName || user.username}
            </Button>
          </Dropdown>
        ) : (
          <>
            <Button
              icon={<LoginOutlined />}
              type="link"
              onClick={() =>
                navigate(
                  `/login?redirect=${encodeURIComponent(
                    window.location.pathname + window.location.search
                  )}`
                )
              }
            >
              Đăng nhập
            </Button>
            <Button
              icon={<UserAddOutlined />}
              type="primary"
              onClick={() =>
                navigate(
                  `/register?redirect=${encodeURIComponent(
                    window.location.pathname + window.location.search
                  )}`
                )
              }
            >
              Đăng ký
            </Button>
          </>
        )}
      </Space>

      {/* MENU MOBILE */}
      <Button
        className="menu-mobile-btn"
        type="text"
        icon={<MenuOutlined />}
        onClick={() => setOpen(true)}
        style={{ display: "none" }}
      />

      <Drawer
        title="AnimeStore"
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={250}
      >
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          items={mobileItems.map((item) => ({
            ...item,
            onClick: () => handleMenuClick(item.key),
          }))}
        />
        <div style={{ marginTop: 20 }}>
          {isLoggedIn ? (
            <>
              <Button
                block
                style={{ textAlign: "left", marginBottom: 8 }}
                onClick={() => handleMenuClick("/purchased")}
              >
                Sản phẩm đã mua
              </Button>

              <Button
                icon={<LogoutOutlined />}
                block
                onClick={handleLogout}
                style={{ textAlign: "left" }}
              >
                Đăng xuất
              </Button>
            </>



          ) : (
            <>
              <Button
                icon={<LoginOutlined />}
                type="link"
                block
                style={{ textAlign: "left" }}
                onClick={() => handleMenuClick("/login")}
              >
                Đăng nhập
              </Button>
              <Button
                icon={<UserAddOutlined />}
                type="primary"
                block
                style={{ marginTop: 8 }}
                onClick={() => handleMenuClick("/register")}
              >
                Đăng ký
              </Button>
            </>
          )}
        </div>
      </Drawer>
    </Header>
  );
}

export default AppHeader;
