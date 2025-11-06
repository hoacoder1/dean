import React from "react";
import { Form, Input, Button, Card, Typography, message } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";

const { Title } = Typography;

const Register = () => {
  const onFinish = async (values) => {
    const newUser = {
      username: values.username,
      email: values.email,
      password: values.password,
    };

    try {
      // 🔹 Gửi yêu cầu đăng ký tới backend Express
      const res = await fetch("http://localhost:3001/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();

      if (res.ok) {
        message.success("🎉 Đăng ký thành công! Vui lòng đăng nhập.");
        window.location.href = "/login";
      } else {
        message.error(data.message || "Đăng ký thất bại!");
      }
    } catch (error) {
      console.error("❌ Lỗi API:", error);
      message.error("Không thể kết nối đến máy chủ.");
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
      <Card
        style={{
          width: 420,
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <Title level={2} style={{ color: "#fa8c16" }}>
            Tạo Tài khoản
          </Title>
          <Typography.Text type="secondary">
            Tham gia cùng chúng tôi ngay hôm nay
          </Typography.Text>
        </div>

        <Form name="register_form" onFinish={onFinish} layout="vertical">
          <Form.Item
            label="Tên hiển thị"
            name="username"
            rules={[{ required: true, message: "Vui lòng nhập tên hiển thị!" }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
              placeholder="Tên bạn muốn hiển thị"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập Email!" },
              { type: "email", message: "Email không đúng định dạng!" },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
              placeholder="Ví dụ: example@mail.com"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: "Vui lòng nhập Mật khẩu!" },
              { min: 6, message: "Mật khẩu phải từ 6 ký tự trở lên!" },
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
              placeholder="Tạo mật khẩu"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Xác nhận Mật khẩu"
            name="confirm"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Vui lòng xác nhận Mật khẩu!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Mật khẩu nhập lại không khớp!")
                  );
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
              placeholder="Xác nhận lại mật khẩu"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                width: "100%",
                backgroundColor: "#fa8c16",
                borderColor: "#fa8c16",
              }}
              size="large"
            >
              Đăng ký
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 15 }}>
          <Typography.Text>
            Đã có tài khoản?{" "}
            <a href="/login" style={{ color: "#1890ff" }}>
              Đăng nhập
            </a>
          </Typography.Text>
        </div>
      </Card>
    </div>
  );
};

export default Register;
