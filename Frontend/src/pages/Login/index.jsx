import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Checkbox,
  Card,
  Typography,
  Space,
  message,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  FacebookOutlined,
  GoogleOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ import AuthContext

const { Title } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth(); // ✅ dùng hàm login từ AuthContext
  const [messageApi, contextHolder] = message.useMessage();

  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get("redirect") || "/";

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.token) {
        messageApi.error("⚠️ Sai tài khoản hoặc mật khẩu!");
        return;
      }

      // ✅ Gọi hàm login từ context
      login(data.user, data.token);

      messageApi.success("🎉 Đăng nhập thành công!");

      // ✅ Chuyển hướng hợp lý
      setTimeout(() => {
        if (data.user.role === "admin") navigate("/", { replace: true });
        else navigate(redirect, { replace: true });
      }, 1000);
    } catch (error) {
      console.error("❌ Lỗi:", error);
      messageApi.error("Không thể kết nối đến máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f0f2f5",
      }}
    >
      {contextHolder}
      <Card
        style={{
          width: 420,
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <Title level={2} style={{ color: "#1890ff" }}>
            Đăng nhập
          </Title>
          <Typography.Text type="secondary">
            Vui lòng đăng nhập để tiếp tục
          </Typography.Text>
        </div>

        <Form name="login_form" onFinish={onFinish} layout="vertical">
          <Form.Item
            label="Tên đăng nhập"
            name="username"
            rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập!" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Nhập tên đăng nhập"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Nhập mật khẩu"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Ghi nhớ tôi</Checkbox>
            </Form.Item>
            <Button
              type="link"
              style={{ float: "right", padding: 0 }}
              href="/forgotpassword"
            >
              Quên mật khẩu?
            </Button>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ width: "100%" }}
              size="large"
            >
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", margin: "20px 0 10px" }}>
          <Typography.Text type="secondary">Hoặc</Typography.Text>
        </div>

        <Space style={{ width: "100%", justifyContent: "center" }}>
          <Button
            icon={<GoogleOutlined />}
            size="large"
            style={{ flexGrow: 1, color: "#DB4437" }}
          >
            Google
          </Button>
          <Button
            icon={<FacebookOutlined />}
            size="large"
            style={{ flexGrow: 1, color: "#4267B2" }}
          >
            Facebook
          </Button>
        </Space>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Typography.Text>
            Chưa có tài khoản?{" "}
            <a href="/register" style={{ color: "#1890ff" }}>
              Đăng ký ngay!
            </a>
          </Typography.Text>
        </div>
      </Card>
    </div>
  );
};

export default Login;
