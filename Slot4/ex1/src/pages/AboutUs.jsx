import React from 'react';
import { Container, Row, Col, Image, Button } from 'react-bootstrap';

const AboutUs = () => {
  return (
    <div style={{ backgroundColor: '#212529', color: 'white', padding: '60px 0', minHeight: '100vh' }}>
      <Container>
        {/* Tiêu đề trang */}
        <Row className="mb-5">
          <Col className="text-center">
            <h1 className="display-4 fw-bold" style={{ fontFamily: 'serif' }}>About Us</h1>
            <div style={{ backgroundColor: '#dc3545', height: '4px', width: '80px', margin: '10px auto' }}></div>
          </Col>
        </Row>

        {/* Nội dung giới thiệu */}
        <Row className="align-items-center">
          {/* Hình ảnh minh họa */}
          <Col md={6} className="mb-4 mb-md-0">
            <Image 
              src="c1.jpg" 
              alt="Pizza House Oven" 
              fluid 
              rounded 
              className="shadow-lg"
            />
          </Col>

          {/* Văn bản giới thiệu */}
          <Col md={6}>
            <h2 className="mb-4" style={{ color: '#dc3545' }}>Pizza House - Nơi Khởi Nguồn Đam Mê</h2>
            <p className="lead">
              Được thành lập từ năm 2010, Pizza House không chỉ là một nhà hàng, 
              mà là nơi chúng tôi chia sẻ tình yêu với ẩm thực Ý truyền thống.
            </p>
            <p>
              Mỗi chiếc bánh Pizza tại đây đều được nhào nặn thủ công từ loại bột mì cao cấp nhất, 
              kết hợp với nước sốt cà chua tươi và phô mai Mozzarella béo ngậy. Chúng tôi nướng bánh 
              trong lò gạch truyền thống để đảm bảo hương vị nguyên bản, giòn tan trong từng thớ bánh.
            </p>
            <p>
              <strong>Triết lý của chúng tôi:</strong> "Chất lượng là danh dự". Chúng tôi cam kết 
              sử dụng nguyên liệu sạch, tươi ngon mỗi ngày để mang lại trải nghiệm tuyệt vời nhất cho bạn.
            </p>
            
            <Button variant="outline-danger" size="lg" className="mt-3">
              Xem Thực Đơn
            </Button>
          </Col>
        </Row>

        {/* Các con số ấn tượng (Stats) */}
        <Row className="text-center mt-5 pt-5 border-top border-secondary">
          <Col xs={6} md={3}>
            <h3 className="fw-bold">15+</h3>
            <p className="text-muted">Năm Kinh Nghiệm</p>
          </Col>
          <Col xs={6} md={3}>
            <h3 className="fw-bold">50+</h3>
            <p className="text-muted">Loại Pizza</p>
          </Col>
          <Col xs={6} md={3}>
            <h3 className="fw-bold">20+</h3>
            <p className="text-muted">Cửa Hàng</p>
          </Col>
          <Col xs={6} md={3}>
            <h3 className="fw-bold">100k+</h3>
            <p className="text-muted">Khách Hàng Tin Dùng</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutUs;