import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Button, message } from "antd";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Pay() {
  const location = useLocation();
  const navigate = useNavigate();
  const {  clearCart } = useCart();
  const { token } = useAuth();
  const total = location.state?.total || 0;

  const bankInfo = {
    bank: "MB",
    account: "8155488888888",
    name: "ADMIN ANIMESTORE",
  };

  const qrUrl = `https://img.vietqr.io/image/${bankInfo.bank}-${bankInfo.account}-compact2.jpg?amount=${total}&addInfo=Thanh+toan+don+hang&accountName=${encodeURIComponent(
    bankInfo.name
  )}`;

  const handleConfirmPaid = async () => {
  try {
    const res = await fetch("http://localhost:3001/pay", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // token từ context
      }
    });

    const data = await res.json();

    if (!res.ok) {
      message.error(data.message || data.error || "Lỗi thanh toán");
      return;
    }

    clearCart(); // Xoá giỏ trên giao diện
    message.success("Thanh toán thành công!");
    navigate("/success");
  } catch (error) {
    console.log(error);
    message.error("Không thể kết nối server");
  }
};

  return (
    <div style={{ textAlign: "center", marginTop: 60, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 400, padding: 20, borderRadius: 16 }}>
        <h2>Quét mã để thanh toán</h2>
        <p style={{ fontSize: 18, marginBottom: 20 }}>
          Số tiền: <strong>{total.toLocaleString()}₫</strong>
        </p>

        <img src={qrUrl} alt="QR" style={{ width: 250, borderRadius: 12, marginBottom: 20 }} />

        <Button type="primary" size="large" block onClick={handleConfirmPaid}>
          Xác nhận thanh toán
        </Button>
      </Card>
    </div>
  );
}

export default Pay;
