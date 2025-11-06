import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, List, Input, Button, Avatar, message } from "antd";
import { useAuth } from "../../context/AuthContext";

const { Title, Paragraph, Text } = Typography;

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const { user, isLoggedIn } = useAuth();

  // ✅ Lấy dữ liệu bài viết và bình luận
  useEffect(() => {
    fetch(`http://localhost:3001/blogs/${id}`)
      .then((res) => res.json())
      .then(setBlog)
      .catch(console.error);

    fetch(`http://localhost:3001/blogs/${id}/comments`)
      .then((res) => res.json())
      .then(setComments)
      .catch(console.error);
  }, [id]);

  // ✅ Gửi bình luận mới
  const handleAddComment = async () => {
    if (!isLoggedIn) {
      message.warning("Vui lòng đăng nhập để bình luận!");
      return;
    }
    if (!newComment.trim()) return;

    try {
      const res = await fetch(`http://localhost:3001/blogs/${id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.username,
          comment: newComment,
        }),
      });
      const data = await res.json();
      setComments((prev) => [data, ...prev]);
      setNewComment("");
    } catch (err) {
      console.error(err);
      message.error("Lỗi khi gửi bình luận!");
    }
  };

  if (!blog)
    return <p style={{ textAlign: "center", marginTop: 50 }}>Đang tải...</p>;

  return (
    <div style={{ padding: "40px 60px", maxWidth: 1000, margin: "0 auto" }}>
      <Title level={2}>{blog.title}</Title>
      <Text type="secondary">✍ {blog.author}</Text>

      <div
        style={{
          width: "100%",
          height: 400,
          borderRadius: 12,
          overflow: "hidden",
          margin: "20px 0",
        }}
      >
        <img
          src={blog.image}
          alt={blog.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
        {blog.content}
      </Paragraph>

      <div style={{ marginTop: 40 }}>
        <Title level={4}>💬 Bình luận</Title>

        <List
          dataSource={comments}
          locale={{ emptyText: "Chưa có bình luận nào." }}
          renderItem={(c) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar>{c.username[0]}</Avatar>}
                title={<Text strong>{c.username}</Text>}
                description={<Text>{c.comment}</Text>}
              />
              <Text type="secondary" style={{ fontSize: 12 }}>
                {c.created_at ? new Date(c.created_at).toLocaleString() : ""}
              </Text>
            </List.Item>
          )}
        />

        <Input.TextArea
          rows={3}
          placeholder={
            isLoggedIn
              ? "Viết bình luận..."
              : "Đăng nhập để viết bình luận..."
          }
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={!isLoggedIn}
          style={{ marginTop: 10 }}
        />

        <Button
          type="primary"
          onClick={handleAddComment}
          disabled={!isLoggedIn}
          style={{ marginTop: 10 }}
        >
          Gửi bình luận
        </Button>
      </div>
    </div>
  );
}

export default BlogDetail;
