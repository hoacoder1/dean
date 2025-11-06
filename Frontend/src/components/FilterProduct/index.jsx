import React from "react";
import { Card, Checkbox, Typography } from "antd";

const { Title } = Typography;

const FilterProduct = ({ onTheLoaiChange, onGiaChange }) => {
  // Danh sách thể loại
  const theLoaiOptions = [
    "Hành động",
    "Phiêu lưu",
    "Tình cảm",
    "Giả tưởng",
    "Kinh dị",
    "Khoa học viễn tưởng",
    "Trinh thám",
    "Tâm lý",
    "Thể thao",
    "Hài hước",
  ];

  // Danh sách giá (đảm bảo value là min-max dạng số)
  const giaOptions = [
    { label: "0đ - 100.000đ", value: "0-100000" },
    { label: "100.000đ - 200.000đ", value: "100000-200000" },
    { label: "200.000đ - 300.000đ", value: "200000-300000" },
    { label: "300.000đ - 400.000đ", value: "300000-400000" },
    { label: "400.000đ - 500.000đ", value: "400000-500000" },
    { label: "500.000đ - 600.000đ", value: "500000-600000" },
    { label: "600.000đ - 700.000đ", value: "600000-700000" },
    { label: "700.000đ - 800.000đ", value: "700000-800000" },
    { label: "800.000đ - 900.000đ", value: "800000-900000" },
    { label: "900.000đ - 1.000.000đ", value: "900000-1000000" },
  ];

  return (
    <Card
      style={{
        backgroundColor: "#f9f9f9",
        borderRadius: "10px",
        border: "none",
      }}
      bodyStyle={{ padding: "16px" }}
    >
      <div
        style={{
          backgroundColor: "#5e7f4f",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: "4px",
          fontWeight: "bold",
          marginBottom: "12px",
          textAlign: "center",
        }}
      >
        BỘ LỌC SẢN PHẨM
      </div>

      {/* THỂ LOẠI */}
      <Title
        level={5}
        style={{ marginBottom: "10px", fontWeight: "600", color: "#333" }}
      >
        Thể loại
      </Title>
      <Checkbox.Group
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
        onChange={onTheLoaiChange}
      >
        {theLoaiOptions.map((item) => (
          <Checkbox key={item} value={item}>
            {item}
          </Checkbox>
        ))}
      </Checkbox.Group>

      {/* GIÁ */}
      <Title
        level={5}
        style={{
          marginTop: "20px",
          marginBottom: "10px",
          fontWeight: "600",
          color: "#333",
        }}
      >
        Giá
      </Title>
      <Checkbox.Group
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
        onChange={onGiaChange}
      >
        {giaOptions.map((g) => (
          <Checkbox key={g.value} value={g.value}>
            {g.label}
          </Checkbox>
        ))}
      </Checkbox.Group>
    </Card>
  );
};

export default FilterProduct;
