import React, { useRef } from "react";
import { Card, Button } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useCart } from "../../context/CartContext";
import FlyToCart from "../FlyToCart";

function ProductCard({ item }) {
  const { addToCart } = useCart();
  const btnWrapperRef = useRef(null);
  const imgRef = useRef(null);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(item);
  };

  return (
    <Card
      hoverable
      className="product-card"
      cover={
        <img
          ref={imgRef}
          alt={item.title}
          src={item.image}
          className="product-image"
        />
      }
    >
      <div className="product-info">
        <div className="product-title">{item.title}</div>
        <div className="product-price">{item.price.toLocaleString()}₫</div>
        <div className="product-category">{item.theLoai}</div>

        <div ref={btnWrapperRef} className="product-btn">
          <Button
            icon={<ShoppingCartOutlined />}
            onClick={handleAdd}
            style={{ width: "100%", borderRadius: 8 }}
          >
            Thêm vào giỏ
          </Button>
        </div>
      </div>

      <FlyToCart triggerRef={btnWrapperRef} imgSrc={item.image} />

      {/* ✅ CSS inline để đồng bộ mọi card */}
      <style>{`
        .product-card {
          width: 200px;
          height: 380px; /* chiều cao cố định */
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: center;
          transition: transform 0.2s ease;
        }
        .product-card:hover {
          transform: translateY(-5px);
        }

        .product-image {
          height: 230px;
          object-fit: cover;
          border-top-left-radius: 10px;
          border-top-right-radius: 10px;
        }

        .product-info {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0 6px 8px;
        }

        .product-title {
          font-weight: 500;
          font-size: 15px;
          min-height: 40px; /* giữ title cân */
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .product-price {
          color: #d4380d;
          font-weight: bold;
          margin-top: 4px;
        }

        .product-category {
          font-size: 13px;
          color: #888;
        }

        .product-btn {
          margin-top: 10px;
        }

        /* ✅ Responsive cho mobile */
        @media (max-width: 768px) {
          .product-card {
            width: 150px;
            height: 340px;
          }
          .product-image {
            height: 190px;
          }
          .product-title {
            font-size: 14px;
            min-height: 36px;
          }
        }
      `}</style>
    </Card>
  );
}

export default ProductCard;
