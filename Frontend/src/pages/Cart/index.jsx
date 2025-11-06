import { App, Table, Button, InputNumber, Empty, Card, Typography } from "antd";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import React from "react";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [showLoginPrompt, setShowLoginPrompt] = React.useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (!isLoggedIn) {
      message.warning("Vui lòng đăng nhập để thanh toán!");
      setShowLoginPrompt(true);
      return;
    }

    navigate("/pay", { state: { total: totalPrice } });
  };

  const columns = [
    {
      title: "Sản phẩm",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <motion.div
          layout
          whileHover={{ scale: 1.02 }}
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <Link
            to={`/products/${record.product_id}`}
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <img
              src={record.image}
              alt={text}
              width={60}
              height={60}
              style={{ borderRadius: 6, objectFit: "cover" }}
            />
            <span>{text}</span>
          </Link>
        </motion.div>
      ),
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price) => `${price.toLocaleString()}₫`,
    },
    {
      title: "Số lượng",
      key: "quantity",
      render: (_, record) => (
        <InputNumber
          min={1}
          value={record.quantity}
          onChange={(value) => updateQuantity(record.cart_item_id, value)}
        />
      ),
    },
    {
      title: "Tổng",
      key: "total",
      render: (_, record) =>
        `${(record.price * record.quantity).toLocaleString()}₫`,
    },
    {
      title: "",
      key: "action",
      render: (_, record) => (
        <Button
          danger
          size="small"
          onClick={() => removeFromCart(record.cart_item_id)}
          style={{ borderRadius: 5 }}
        >
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: "40px 10%", minHeight: "70vh" }}>
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        🛒 Giỏ hàng của bạn
      </motion.h2>

      {cartItems.length > 0 ? (
        <>
          <motion.div layout>
            <Table
              columns={columns}
              dataSource={cartItems.map((item) => ({
                ...item,
                key: item.product_id
              }))}
              pagination={false}
              style={{ marginTop: 20 }}
              scroll={{ x: 600 }}
            />
          </motion.div>

          <Card
            style={{
              maxWidth: 400,
              marginLeft: "auto",
              marginTop: 30,
              borderRadius: 12,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <h3>Tổng cộng: {totalPrice.toLocaleString()}₫</h3>
            <Button
              type="primary"
              size="large"
              style={{ marginTop: 10, width: "100%", borderRadius: 8 }}
              onClick={handleCheckout}
            >
              Thanh toán ngay
            </Button>
            {showLoginPrompt && ( <div style={{ marginTop: 20, padding: "12px 16px", background: "#fffbe6", border: "1px solid #ffe58f", borderRadius: 8, textAlign: "center", }} > <Typography.Text> Bạn chưa đăng nhập.{" "} <Button type="link" onClick={() => navigate("/login?redirect=/cart")} style={{ padding: 0 }} > Đăng nhập ngay </Button> </Typography.Text> </div> )}
          </Card>
        </>
      ) : (
        <Empty description="Giỏ hàng trống" style={{ marginTop: 50 }} />
      )}
    </div>
  );
}

export default Cart;
