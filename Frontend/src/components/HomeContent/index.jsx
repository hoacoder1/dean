// src/components/HomeContent.jsx
import { Typography, Divider } from "antd";
import ProductSection from "../ProductSection";

const { Title, Text } = Typography;

function HomeContent({ title, subtitle, apiUrl }) {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      {/* Tiêu đề */}
      <Title level={3} style={{ letterSpacing: 1.5, marginBottom: 0 }}>
        {title}
      </Title>
      <Divider style={{ width: 80, margin: "8px auto 16px", borderColor: "#000" }} />
      <Text type="secondary">{subtitle}</Text>

      {/* Gọi danh sách sản phẩm */}
      <ProductSection apiUrl={apiUrl} />

      {/* CSS nội tuyến */}
      <style>{`
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
          border: 1px solid #d9d9d9;
        }

        .card-hover:hover .hover-zoom {
          transform: scale(1.06);
        }

        .btn-add:hover {
          background-color: #1677ff !important;
          color: white !important;
          border-color: #1677ff !important;
        }

        @media (max-width: 576px) {
          .ant-card {
            width: 90% !important;
          }
        }
      `}</style>
    </div>
  );
}

export default HomeContent;
