import { useState } from "react";
import FilterProduct from "../../components/FilterProduct";
import Slides from "../../components/Slides";
import { Row, Col } from "antd";
import ProductSectionPages from "../../components/ProductSectionPages";

function Product() {
  const [filters, setFilters] = useState({ theLoai: [], gia: [] });

  const handleTheLoaiChange = (values) => {
    setFilters((prev) => ({ ...prev, theLoai: values }));
  };

  const handleGiaChange = (values) => {
    setFilters((prev) => ({ ...prev, gia: values }));
  };

  return (
    <>
      <Row gutter={[16, 16]} justify="center">
        <Col xs={22}>
          <Slides />
        </Col>
      </Row>

      <Row gutter={[16, 16]} justify="center">
        <Col xs={22}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8} md={6} >
              <FilterProduct
                onTheLoaiChange={handleTheLoaiChange}
                onGiaChange={handleGiaChange}
              />
            </Col>
            <Col xs={24} sm={16} md={18}>
              <ProductSectionPages
                apiUrl="http://localhost:3001/products"
                filters={filters}
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default Product;
