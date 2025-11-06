import { Row, Col, Card } from 'antd';
import 'antd/dist/reset.css';
import './Home.scss'
import { BookOutlined, UserOutlined, HeartOutlined, } from "@ant-design/icons";
import ShippingPartners from '../../components/Ship';
import Slides from '../../components/Slides';
import HomeContent from '../../components/HomeContent';

function Home() {

    const stats = [

        {
            icon: <BookOutlined />,
            title: "Những Bản Manga mới nhất",
            number: "3000+",
            color: "#5AC8FA",
        },

        {
            icon: <UserOutlined />,
            title: "Khách hàng thân thiết",
            number: "999+",
            color: "#A58BBE",

        },

        {
            icon: <HeartOutlined />,
            title: "Thế Giới của Light Novel",
            number: "300+",
            color: "#FF7F6A",

        },

    ];

    return (

        <>

            <Slides />

            <div className="home-stats">
                <Row gutter={[16, 16]} justify="center">
                    {stats.map((item, index) => (
                        <Col key={index} xs={22} sm={10} md={6} lg={6}>
                            <Card
                                bordered={false}
                                className="stat-card"
                                style={{ backgroundColor: item.color }}
                            >
                                <div className="icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.number}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            <div className="home-section">
                <HomeContent
                    title="MỚI NHẤT TRONG TUẦN"
                    subtitle="Cùng tìm hiểu sách mới nhất của chúng tôi"
                    apiUrl="http://localhost:3001/products?start=0&limit=6"
                />

                <HomeContent
                    title="SẮP PHÁT HÀNH"
                    subtitle="Sách dự kiến được phát hành trong thời gian tới"
                    apiUrl="http://localhost:3001/products?start=6&limit=6"
                />

                <HomeContent
                    title="BEST SELLER"
                    subtitle="Những truyện tranh được săn đón nhiều nhất"
                    apiUrl="http://localhost:3001/products?start=12&limit=6"
                />

                <div>
                    <ShippingPartners />
                </div>

            </div>

        </>
    )
}
export default Home;