import { useEffect, useState } from "react";
import { Row, Col } from "antd";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Card";

function ProductSection({
  apiUrl,
  products: productsProp,
  horizontal = false,
  limit = null, // ✅ thêm prop limit
}) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (Array.isArray(productsProp) && productsProp.length > 0) {
      setProducts(productsProp);
      return;
    }

    if (!apiUrl) {
      setProducts([]);
      return;
    }

    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          setProducts([]);
          return;
        }
        setProducts([...data].reverse());
      })
      .catch((err) => {
        console.error("Lỗi tải sản phẩm:", err);
        setProducts([]);
      });
  }, [apiUrl, productsProp]);

  const displayProducts =
    Array.isArray(productsProp) && productsProp.length ? productsProp : products;

  const createSlug = (title) =>
    title
      ? title
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : "";

  const safeList = Array.isArray(displayProducts)
    ? displayProducts.filter(Boolean)
    : [];

  // ✅ chỉ cắt 6 sản phẩm nếu có limit
  const shown = limit ? safeList.slice(0, limit) : safeList;

  if (horizontal) {
    return (
      <>
        {shown.map((item) => (
          <div
            key={item?.id}
            style={{ flex: "0 0 auto", width: 200, cursor: "pointer" }}
            onClick={() =>
              item && navigate(`/products/${item.id}-${createSlug(item.title)}`)
            }
          >
            <ProductCard item={item} />
          </div>
        ))}
      </>
    );
  }

  return (
    <Row gutter={[20, 20]} justify="center" style={{ marginTop: 40 }}>
      {shown.map((item) => (
        <Col
          key={item?.id}
          xs={24}
          sm={12}
          md={8}
          lg={6}
          xl={4}
          style={{
            display: "flex",
            justifyContent: "center",
            cursor: "pointer",
          }}
          onClick={() =>
            item && navigate(`/products/${item.id}-${createSlug(item.title)}`)
          }
        >
          <ProductCard item={item} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductSection;
