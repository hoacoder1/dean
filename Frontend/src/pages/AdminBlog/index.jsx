import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Input,
  Typography,
  Space,
  Popconfirm,
  message,
  Image,
} from "antd";

const { Title } = Typography;
const { TextArea } = Input;

function AdminBlog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    content: "",
    image: "",
    author: "Admin",
  });
  const [editingBlog, setEditingBlog] = useState(null);

  // =====================
  // FETCH DỮ LIỆU BLOG
  // =====================
  const fetchBlogs = () => {
    setLoading(true);
    fetch("http://localhost:3001/blogs")
      .then((res) => res.json())
      .then((data) => setBlogs(data.reverse()))
      .catch(() => message.error("Không thể tải danh sách blog"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // =====================
  // MỞ / ĐÓNG MODAL
  // =====================
  const openModal = (blog = null) => {
    if (blog) {
      setEditingBlog(blog);
      setForm({
        title: blog.title,
        content: blog.content,
        image: blog.image,
        author: blog.author,
      });
    } else {
      setEditingBlog(null);
      setForm({ title: "", content: "", image: "", author: "Admin" });
    }
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingBlog(null);
  };

  // =====================
  // THÊM / SỬA BLOG
  // =====================
  const handleSubmit = () => {
    if (!form.title || !form.content || !form.image)
      return message.warning("Vui lòng nhập đầy đủ thông tin!");

    const url = editingBlog
      ? `http://localhost:3001/blogs/${editingBlog.id}`
      : "http://localhost:3001/blogs";

    const method = editingBlog ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        message.success(editingBlog ? "Cập nhật bài viết thành công!" : "Thêm blog thành công!");
        fetchBlogs();
        setIsModalOpen(false);
        setEditingBlog(null);
        setForm({ title: "", content: "", image: "", author: "Admin" });
      })
      .catch(() => message.error("Lỗi khi lưu bài viết!"));
  };

  // =====================
  // XÓA BLOG
  // =====================
  const handleDelete = (id) => {
    fetch(`http://localhost:3001/blogs/${id}`, { method: "DELETE" })
      .then(() => {
        message.success("Đã xóa blog!");
        setBlogs((prev) => prev.filter((b) => b.id !== id));
      })
      .catch(() => message.error("Lỗi khi xóa!"));
  };

  // =====================
  // TABLE CỘT DỮ LIỆU
  // =====================
  const columns = [
    {
      title: "Ảnh",
      dataIndex: "image",
      key: "image",
      render: (src) => <Image src={src} alt="" width={80} height={60} />,
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Tác giả",
      dataIndex: "author",
      key: "author",
      width: 120,
    },
    {
      title: "Hành động",
      key: "actions",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa bài này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger type="link">
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // =====================
  // RENDER
  // =====================
  return (
    <div style={{ padding: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Title level={2}>📰 Quản lý Blog</Title>
        <Button type="primary" onClick={() => openModal()}>
          + Thêm blog mới
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={blogs}
        rowKey="id"
        loading={loading}
        bordered
        pagination={{ pageSize: 6 }}
        style={{ marginTop: 20 }}
      />

      <Modal
        title={editingBlog ? "✏️ Chỉnh sửa blog" : "📝 Thêm blog mới"}
        open={isModalOpen}
        onCancel={handleCancel}
        onOk={handleSubmit}
        okText={editingBlog ? "Cập nhật" : "Đăng bài"}
        cancelText="Hủy"
      >
        <Input
          placeholder="Tiêu đề"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ marginBottom: 10 }}
        />
        <Input
          placeholder="Link ảnh"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          style={{ marginBottom: 10 }}
        />
        <TextArea
          rows={6}
          placeholder="Nội dung bài viết"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          style={{ marginBottom: 10 }}
        />
      </Modal>
    </div>
  );
}

export default AdminBlog;
