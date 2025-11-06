import React, { useEffect, useState } from "react";
import { Row, Col, Card, Typography, Spin, Empty } from "antd";
import { useAuth } from "../../context/AuthContext";

const { Title, Text } = Typography;

const Purchased = () => {
    const { token } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;

        fetch("http://localhost:3001/purchased", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((data) => {
                setItems(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [token]);

    if (loading)
        return (
            <div style={{ textAlign: "center", marginTop: "100px" }}>
                <Spin size="large" />
            </div>
        );

    return (
        <div style={{ padding: "40px 0" }}>
            <Row justify="center">
                {/* Cách trái phải mỗi bên 4/24, giữa là 16/24 */}
                <Col xs={24} sm={20} md={16} lg={16}>
                    <Title level={2} style={{ textAlign: "center", marginBottom: "40px" }}>
                        🛍️ Sản phẩm đã mua
                    </Title>

                    {items.length === 0 ? (
                        <Empty description="Bạn chưa mua sản phẩm nào." />
                    ) : (
                        <Row gutter={[24, 24]} justify="center">
                            {items.map((item) => (
                                <Col xs={24} sm={12} md={8} lg={8} key={item.id}>
                                    <Card
                                        hoverable
                                        style={{
                                            height: "100%", // ✅ đảm bảo card cao bằng nhau
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "space-between",
                                        }}
                                        cover={
                                            <img
                                                alt={item.title}
                                                src={item.image}
                                                style={{
                                                    height: "220px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px 8px 0 0",
                                                }}
                                            />
                                        }
                                    >
                                        <div style={{ flexGrow: 1 }}>
                                            {/* ✅ Tiêu đề có chiều cao cố định, xuống dòng nếu quá dài */}
                                            <Title
                                                level={5}
                                                style={{
                                                    marginBottom: 8,
                                                    minHeight: "48px",
                                                    lineHeight: "24px",
                                                    overflow: "hidden",
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: "vertical",
                                                }}
                                            >
                                                {item.title}
                                            </Title>

                                            <Text strong>Giá: </Text>
                                            <Text>{item.price.toLocaleString()}₫</Text>
                                            <br />
                                            <Text strong>Số lượng: </Text>
                                            <Text>{item.quantity}</Text>
                                            <br />
                                            <Text strong>Ngày mua: </Text>
                                            <Text>
                                                {new Date(item.bought_at).toLocaleString("vi-VN")}
                                            </Text>
                                        </div>

                                        <div>
                                            <hr style={{ margin: "12px 0" }} />
                                            <Text strong style={{ color: "#1677ff" }}>
                                                Tổng: {(item.price * item.quantity).toLocaleString()}₫
                                            </Text>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )}
                </Col>
            </Row>
        </div>
    );
};

export default Purchased;
