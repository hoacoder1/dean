import React from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';
import { MailOutlined } from '@ant-design/icons';

const { Title } = Typography;

const ForgotPassword = () => {
    // Hàm xử lý khi form được submit thành công
    const onFinish = (values) => {
        console.log('Yêu cầu đặt lại mật khẩu:', values);
        // Ở đây bạn sẽ gọi API gửi liên kết đặt lại mật khẩu qua email
        alert('Yêu cầu đã được gửi! Vui lòng kiểm tra Email.');
    };

    return (
        <div 
            style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '100vh', 
                background: '#f0f2f5' 
            }}
        >
            <Card 
                style={{ 
                    width: 420, 
                    padding: '20px',
                    borderRadius: '10px', 
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)' 
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: 30 }}>
                    <Title level={2} style={{ color: '#f5222d' }}>Quên Mật khẩu?</Title>
                    <Typography.Text type="secondary">
                        Nhập Email để nhận liên kết đặt lại mật khẩu
                    </Typography.Text>
                </div>
                
                <Form
                    name="forgot_password_form"
                    onFinish={onFinish}
                    layout="vertical"
                >
                    {/* Email */}
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Vui lòng nhập Email!' },
                            { type: 'email', message: 'Email không đúng định dạng!' }
                        ]}
                    >
                        <Input 
                            prefix={<MailOutlined style={{ color: 'rgba(0,0,0,.25)' }} />} 
                            placeholder="Nhập địa chỉ Email của bạn" 
                            size="large"
                        />
                    </Form.Item>

                    {/* Nút Gửi yêu cầu */}
                    <Form.Item>
                        <Button 
                            type="primary" 
                            htmlType="submit" 
                            style={{ width: '100%', backgroundColor: '#f5222d', borderColor: '#f5222d' }} // Màu nổi bật cho nút đặt lại
                            size="large"
                        >
                            Gửi yêu cầu đặt lại
                        </Button>
                    </Form.Item>
                </Form>
                
                <div style={{ textAlign: 'center', marginTop: 15 }}>
                    <Typography.Text>
                        <a href="/login" style={{ color: '#1890ff' }}>Quay lại Đăng nhập</a>
                    </Typography.Text>
                </div>

            </Card>
        </div>
    );
}

export default ForgotPassword;