import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Success() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
          alt="success"
          width={100}
        />
      </motion.div>

      <h2 style={{ marginTop: 20 }}>Thanh toán thành công!</h2>
      <p>Cảm ơn bạn đã mua hàng tại cửa hàng của chúng tôi 💙</p>
      <Button
        type="primary"
        onClick={() => navigate("/")}
        style={{ marginTop: 20, marginBottom:20 }}
      >
        Quay lại trang chủ
        
      </Button>
    </div>
  );
}

export default Success;
