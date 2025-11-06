
import { Row, Col, Form, Input, Button } from "antd";
import {
    EnvironmentOutlined,
    PhoneOutlined,
    MailOutlined,
} from "@ant-design/icons";
import "./footer.scss";


function Footer() {
    return (
        <>
            <div className="footer-container">
                <div className="footer-content">
                    <Row gutter={[32, 32]}>
                        {/* Cột 1 */}
                        <Col xs={24} sm={12} md={6}>
                            <div className="logo">AnimeStore</div>
                            <h4 className="footer-title">WEBSITE THUỘC QUYỀN</h4>
                            <p>
                                Công Ty Cổ Phần Xuất Bản và Thương mại AnimeStore <br /> <br />
                                Mã Số Thuế: 11222432, do Sở Kế Hoạch và Đầu Tư cấp
                            </p>
                            <img
                                src="https://pos.nvncdn.com/b47809-47548/art/artCT/20190711_9MTXY8s2VKUAvSRYYKpweJkb.jpg"
                                alt="Đã thông báo Bộ Công Thương"
                                className="footer-cert"
                            />
                        </Col>

                        {/* Cột 2 */}
                        <Col xs={24} sm={12} md={6}>
                            <h4 className="footer-title">LIÊN HỆ</h4>
                            <p><EnvironmentOutlined /> 207 Giải Phóng - Hai Bà Trưng -Hà Nội </p>
                            <p><PhoneOutlined /> 0123 456 789</p>
                            <p><MailOutlined />1222432@st.neu.edu.vn</p>

                            <h4 className="footer-title">ĐĂNG KÝ NHẬN TIN</h4>
                            <Form layout="inline" className="footer-form">
                                <Form.Item name="email">
                                    <Input placeholder="Vui lòng nhập địa chỉ email" />
                                </Form.Item>
                                <Form.Item>
                                    <Button type="primary">Gửi</Button>
                                </Form.Item>
                            </Form>
                        </Col>

                        {/* Cột 3 */}
                        <Col xs={24} sm={12} md={6}>
                            <h4 className="footer-title">CHÍNH SÁCH CHUNG</h4>
                            <ul className="footer-list">
                                <li>Điều khoản sử dụng</li><br />
                                
                                <li>Chính Sách Thanh Toán</li><br />
                                <li>Chính sách bảo mật</li><br />
                                <li>Chính Sách Giao Hàng</li><br />
                                <li>Chính Sách Đổi Trả</li><br />
                            </ul>
                        </Col>

                        {/* Cột 4 */}
                        <Col xs={24} sm={12} md={6}>
                            <h4 className="footer-title">FANPAGE</h4>
                            <div className="footer-fanpage">
                                <iframe
                                    title="Fanpage"
                                    src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/hikarushop.vn&tabs&width=250&height=150&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                                    width="250"
                                    height="150"
                                    style={{ border: "none", overflow: "hidden" }}
                                    scrolling="no"
                                    frameBorder="0"
                                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                ></iframe>
                            </div>
                        </Col>
                    </Row>
                </div>

            </div>
            <div className="no-copy">Copyright © 2025 Designed by AnimeStore | Power by AnimeStore</div>
        </>
    )
};

export default Footer;
