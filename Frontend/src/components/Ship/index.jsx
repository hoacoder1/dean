import React from "react";
import { Row, Col, Typography, Divider } from "antd";

const { Title } = Typography;

function ShippingPartners() {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center", background: "#fff" }}>
      {/* Tiêu đề */}
      <Title level={3} style={{ letterSpacing: 1.5, marginBottom: 0 }}>
        ĐỐI TÁC VẬN CHUYỂN
      </Title>
      <Divider style={{ width: 80, margin: "8px auto 40px", borderColor: "#000" }} />

      <Row gutter={[30, 30]} justify="center">
        {/* VNPOST */}
        <Col xs={24} sm={12} md={8}>
          <div className="partner-card">
            <img
              src="https://my.vnpost.vn/img/auth/logo.png"
              alt="VNPOST"
              className="partner-logo"
            />
            <p className="partner-text">
              Giao hàng đến 63 tỉnh thành trên toàn quốc. Đối tác vận chuyển chính
              của Hikaru là Tổng công ty Bưu điện Việt Nam (VNPost) được hình thành
              trên cơ sở triển khai Đề án thí điểm hình thành Tập đoàn Bưu chính
              Viễn thông Việt Nam.
            </p>
            <p className="partner-name">VNPOST</p>
          </div>
        </Col>

        {/* GRAB */}
        <Col xs={24} sm={12} md={8}>
          <div className="partner-card">
            <img
              src="https://play-lh.googleusercontent.com/lUb-D8akcMtF46SvrCnmLiH8-2BpfJB3GEubptM7jBXJZKPCrmw7YZH8WzX7Yt1WoA"
              alt="Grab"
              className="partner-logo"
            />
            <p className="partner-text">
              Giao hàng trong ngày tại TP Hà Nội. Đối tác vận chuyển nhanh của AnimeStore
              là công ty TNHH Grab, có mặt tại các thành phố lớn trên toàn quốc.
            </p>
            <p className="partner-name">GRAB</p>
          </div>
        </Col>

        {/* GHN */}
        <Col xs={24} sm={12} md={8}>
          <div className="partner-card">
            <img
              src="https://vntracuu.com/images/vn/logo/ghn.webp"
              alt="GHN"
              className="partner-logo"
            />
            <p className="partner-text">
              Giao Hàng Nhanh (GHN) là công ty vận chuyển chuyên nghiệp phục vụ hàng triệu
              đơn hàng mỗi ngày, với hệ thống phân phối toàn quốc.
            </p>
            <p className="partner-name">GIAO HÀNG NHANH</p>
          </div>
        </Col>
      </Row>

      {/* CSS nội tuyến */}
      <style>{`
        .partner-card {
          background: #fff;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          height: 100%;
          transition: all 0.3s ease;
        }

        .partner-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
        }

        .partner-logo {
          width: 140px;
          height: auto;
          margin-bottom: 16px;
        }

        .partner-text {
          text-align: justify;
          font-size: 14px;
          color: #555;
          min-height: 100px;
          
        }

        .partner-name {
          color: #d32f2f;
          font-weight: 600;
          margin-top: 8px;
        }

        @media (max-width: 576px) {
          .partner-logo {
            width: 110px;
          }
        }
      `}</style>
    </div>
  );
}

export default ShippingPartners;
