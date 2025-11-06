import React, { useEffect, useState } from "react";
import {
    Table,
    Typography,
    Button,
    Modal,
    Form,
    Input,
    InputNumber,
    Upload,
    message,
    Popconfirm,
    Select,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
const { Title } = Typography;
const { Option } = Select;

function AdminProduct() {
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    // 🔹 Lấy danh sách truyện
    const fetchProducts = () => {
        fetch("http://localhost:3001/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch(() => message.error("Lỗi khi tải danh sách truyện"));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // 🔹 Mở modal thêm hoặc sửa
    const openModal = (product = null) => {
        setEditingProduct(product);
        setIsModalOpen(true);
        form.setFieldsValue(product || { title: "", theLoai: "", price: 0, tomTat: "", image: "" });
    };

    // 🔹 Xử lý lưu (thêm hoặc sửa)
    // 🔹 Xử lý lưu (thêm hoặc sửa)
    const handleSave = async () => {
        try {
            const values = await form.validateFields();

            const newData = {
                ...values,
                image: values.image?.fileList?.[0]?.thumbUrl || values.image || "",
            };

            if (editingProduct) {
                // 🔸 Sửa sản phẩm
                await fetch(`http://localhost:3001/products/${editingProduct.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newData),
                });
                message.success("✅ Sửa truyện thành công!");
                // Cập nhật sản phẩm đã sửa trong danh sách hiện tại
                setProducts((prev) =>
                    prev.map((p) =>
                        p.id === editingProduct.id ? { ...p, ...newData } : p
                    )
                );
            } else {
                // 🔸 Thêm sản phẩm mới
                const res = await fetch("http://localhost:3001/products", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newData),
                });
                const added = await res.json();
                message.success("✅ Thêm truyện mới thành công!");

                // 🔹 Thêm sản phẩm mới lên đầu danh sách mà không fetch lại
                setProducts((prev) => [added, ...prev]);
            }

            setIsModalOpen(false);
            setEditingProduct(null);
        } catch (err) {
            message.error("Vui lòng nhập đầy đủ thông tin!");
        }
    };


    // 🔹 Xóa truyện
    const handleDelete = async (id) => {
        await fetch(`http://localhost:3001/products/${id}`, { method: "DELETE" });
        message.success("🗑️ Xóa truyện thành công!");
        setProducts((prev) => prev.filter((p) => p.id !== id));
    };

    const columns = [
        {
            title: "Ảnh",
            dataIndex: "image",
            render: (url) => (
                <img
                    src={url}
                    alt=""
                    style={{ width: 70, height: 90, objectFit: "cover", borderRadius: 6 }}
                />
            ),
        },
        { title: "Tên truyện", dataIndex: "title" },
        { title: "Thể loại", dataIndex: "theLoai" },
        { title: "Giá", dataIndex: "price" },
        { title: "Tóm tắt", dataIndex: "tomTat" },
        {
            title: "Hành động",
            render: (_, record) => (
                <>
                    <Button
                        type="link"
                        onClick={() => openModal(record)}
                        style={{ marginRight: 8 }}
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Xóa truyện này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button danger type="link">
                            Xóa
                        </Button>
                    </Popconfirm>
                </>
            ),
        },
    ];

    return (
        <div style={{ padding: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Title level={2}>📰 Quản lý Truyện</Title>
                <Button type="primary" onClick={() => openModal()}>
                    + Thêm truyện mới
                </Button>
            </div>

        

            <Table
                dataSource={products}
                columns={columns}
                rowKey="id"
                pagination={{ pageSize: 6 }}
            />

            <Modal
                title={editingProduct ? "Sửa truyện" : "Thêm truyện mới"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                onOk={handleSave}
                okText={editingProduct ? "Lưu thay đổi" : "Thêm"}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Tên truyện"
                        name="title"
                        rules={[{ required: true, message: "Nhập tên truyện" }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Thể loại"
                        name="theLoai"
                        rules={[{ required: true, message: "Chọn thể loại" }]}
                    >
                        <Select placeholder="Chọn thể loại">
                            <Option value="Hành động">Hành động</Option>
                            <Option value="Hành động">Phiêu lưu</Option>
                            <Option value="Hành động">Tình cảm</Option>
                            <Option value="Hành động">Giả tưởng</Option>
                            <Option value="Hành động">Kinh dị</Option>
                            <Option value="Hành động">Khoa học viễn tưởng</Option>
                            <Option value="Tình cảm">Trinh thám</Option>
                            <Option value="Kinh dị">Tâm lý</Option>
                            <Option value="Hài hước">Thể thao</Option>
                            <Option value="Hài hước">Hài hước</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Giá (VNĐ)"
                        name="price"
                        rules={[{ required: true, message: "Nhập giá truyện" }]}
                    >
                        <InputNumber style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item label="Tóm tắt" name="tomTat">
                        <Input.TextArea rows={3} />
                    </Form.Item>

                    <Form.Item label="Ảnh" name="image">
                        <Upload
                            listType="picture"
                            maxCount={1}
                            beforeUpload={() => false}
                        >
                            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default AdminProduct;
