import { useEffect, useState } from "react";
import { Card, Row, Col, Typography } from "antd";
import { Link } from "react-router-dom";
import "./BlogList.scss";

const { Title, Paragraph } = Typography;

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/blogs")
      .then((res) => res.json())
      .then(setBlogs)
      .catch(console.error);
  }, []);

  if (!blogs.length)
    return <p style={{ textAlign: "center", marginTop: 50 }}>Đang tải...</p>;

  const [first, ...rest] = blogs;

  // Hàm chia mảng thành các nhóm 3
  const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const rows = chunkArray(rest, 3);

  return (
    <div className="blog-container">
      <Title level={2} className="blog-title">📰 Bài viết mới nhất</Title>

      {/* Blog nổi bật (to) */}
      <Row justify="center" style={{ marginBottom: 50 }}>
        <Col xs={24} sm={22} md={18} lg={12}>
          <Link to={`/blog/${first.id}`}>
            <Card
              hoverable
              cover={
                <div className="featured-image-wrapper">
                  <img src={first.image} alt={first.title} className="featured-image" />
                </div>
              }
              className="featured-card"
            >
              <Title level={3}>{first.title}</Title>
              <Paragraph ellipsis={{ rows: 3 }}>{first.content.slice(0, 250)}...</Paragraph>
              <p className="author">✍ {first.author}</p>
            </Card>
          </Link>
        </Col>
      </Row>

      {/* Các blog còn lại: lặp nhiều Row, mỗi Row 3 sản phẩm */}
      {rows.map((group, index) => (
        <Row gutter={[24, 24]} justify="center" key={index} style={{ marginBottom: 24 }}>
          {group.map((blog) => (
            <Col key={blog.id} xs={24} sm={12} md={8} lg={4}>
              <Link to={`/blog/${blog.id}`}>
                <Card
                  hoverable
                  className="blog-card"
                  cover={
                    <div className="blog-image-wrapper">
                      <img src={blog.image} alt={blog.title} className="blog-image" />
                    </div>
                  }
                >
                  <Title level={4} ellipsis={{ rows: 2 }}>{blog.title}</Title>
                  <Paragraph ellipsis={{ rows: 3 }}>{blog.content.slice(0, 150)}...</Paragraph>
                  <p className="author">✍ {blog.author}</p>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      ))}
    </div>
  );
}

export default BlogList;
