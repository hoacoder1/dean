import { useRef } from "react";
import { Carousel, Button } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "antd/dist/reset.css";
import "./slides.scss";

function Slides() {
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  // ✅ Hàm chuyển chuỗi thành slug không dấu
  const toSlug = (str) => {
    return str
      .normalize("NFD") // tách dấu
      .replace(/[\u0300-\u036f]/g, "") // xóa dấu
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") // thay khoảng trắng và ký tự đặc biệt thành "-"
      .replace(/(^-|-$)/g, ""); // xóa dấu - ở đầu/cuối
  };

  const slides = [
    {
      id: 6,
      title: "Hỏa Long Thức Tỉnh",
      desc: "Một chiến binh trẻ thức tỉnh sức mạnh long thần...",
      image:
        "https://theme.hstatic.net/1000376556/1001014889/14/psl_1_r1_slide_img_3.jpg?v=68",
    },
    {
      id: 7,
      title: "Bí Ẩn Vùng Đất Băng Giá",
      desc: "Cuộc hành trình vào nơi tận cùng băng tuyết...",
      image:
        "https://theme.hstatic.net/1000376556/1001014889/14/psl_1_r1_slide_img_1.jpg?v=68",
    },
    {
      id: 8,
      title: "Thành Phố Bóng Đêm",
      desc: "Câu chuyện về những linh hồn bị lãng quên...",
      image:
        "https://theme.hstatic.net/1000376556/1001014889/14/psl_1_r1_slide_img_2.jpg?v=68",
    },
  ];

  const handleClick = (id, title) => {
    const slug = toSlug(title);
    // ✅ điều hướng tới đúng URL
    navigate(`/products/${id}-${slug}`);
  };

  return (
    <div className="home-carousel">
      {/* Nút mũi tên trái */}
      <Button
        className="nav-btn left"
        shape="circle"
        size="large"
        icon={<LeftOutlined />}
        onClick={() => carouselRef.current?.prev()}
      />

      {/* Nút mũi tên phải */}
      <Button
        className="nav-btn right"
        shape="circle"
        size="large"
        icon={<RightOutlined />}
        onClick={() => carouselRef.current?.next()}
      />

      {/* Slide */}
      <Carousel
        ref={carouselRef}
        autoplay
        autoplaySpeed={4000}
        pauseOnHover
        draggable
        dots={{ className: "custom-dots" }}
      >
        {slides.map((s, i) => (
          <div
            className="slide-item"
            key={i}
            onClick={() => handleClick(s.id, s.title)}
            style={{ cursor: "pointer" }}
          >
            <img src={s.image} alt={s.title} className="slide-image" />
            <div className="slide-text">
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}

export default Slides;
