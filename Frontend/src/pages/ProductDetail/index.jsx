import { useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Row, Col, Typography, Button } from "antd";

import ProductSection from "../../components/ProductSection";
import FlyToCart from "../../components/FlyToCart";
import { useCart } from "../../context/CartContext";

const { Title, Paragraph } = Typography;

function ProductDetail() {
  const { id } = useParams();
  const productId = id.split("-")[0];
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const addButtonRef = useRef(null);

  // ✅ Chiều cao ảnh thay đổi theo kích thước màn hình
  const [imgHeight, setImgHeight] = useState(700);

  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth < 576) setImgHeight(350); // mobile
      else if (window.innerWidth < 992) setImgHeight(500); // tablet
      else setImgHeight(700); // pc
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => {
        const current = data.find((p) => String(p.id) === productId);
        setProduct(current);
        setRelated(
          data.filter((p) => p.theLoai === current.theLoai && p.id !== current.id)
        );
      });
  }, [productId]);

  const handleAddDetail = () => {
    addToCart(product);
  };

  if (!product) return <p>Đang tải...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <Row gutter={[24, 24]}>
        {/* Ảnh chi tiết sản phẩm */}
        <Col xs={24} md={7}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              height: `${imgHeight}px`, // ✅ responsive
              borderRadius: "12px",
              objectFit: "cover",
              maxWidth: "100%",
              display: "block",
            }}
          />
        </Col>

        {/* Thông tin sản phẩm */}
        <Col xs={24} md={7}>
          <Title level={2}>{product.title}</Title>
          <Title level={4} style={{ color: "#fa541c" }}>
            {product.price.toLocaleString()}đ
          </Title>
          <Title level={4}>Thể loại: {product.theLoai}</Title>
          <Paragraph style={{ marginTop: 20 }}>{product.tomTat}</Paragraph>

          <Button
            type="primary"
            size="large"
            ref={addButtonRef}
            onClick={handleAddDetail}
            style={{ marginTop: 20 }}
          >
            🛒 Thêm vào giỏ hàng
          </Button>

          <FlyToCart triggerRef={addButtonRef} imgSrc={product.image} />
        </Col>

        {/* Sản phẩm liên quan */}
        <Col xs={24} md={10}>
          <Title level={3}>Sản phẩm liên quan</Title>
          <div
            ref={scrollRef}
            style={{
              display: "flex",
              gap: 16,
              overflowX: "auto",
              overflowY: "hidden", // ✅ xóa thanh cuộn dọc
              paddingBottom: "8px",
              scrollBehavior: "smooth",
            }}
          >
            <ProductSection products={related.slice(0, 12)} horizontal />
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default ProductDetail;
