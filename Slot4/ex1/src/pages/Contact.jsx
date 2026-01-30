import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Contact = () => {
  return (
    <div style={{ backgroundColor: '#212529', color: 'white', padding: '60px 0', minHeight: '100vh' }}>
      <Container>
        <Row className="mb-5">
          <Col className="text-center">
            <h1 className="display-4 fw-bold" style={{ fontFamily: 'serif' }}>Contact Us</h1>
            <div style={{ backgroundColor: '#dc3545', height: '4px', width: '80px', margin: '10px auto' }}></div>
            <p className="mt-3 text-muted">Chúng tôi luôn sẵn sàng lắng nghe ý kiến từ bạn!</p>
          </Col>
        </Row>

        <Row>
          {/* Thông tin liên hệ & Bản đồ */}
          <Col lg={5} className="mb-4">
            <Card bg="dark" className="text-white border-secondary h-100">
              <Card.Body>
                <h3 className="mb-4" style={{ color: '#dc3545' }}>Thông tin chi tiết</h3>
                <p><strong>📍 Địa chỉ:</strong> 123 Đường Pizza, Quận 1, TP. Hồ Chí Minh</p>
                <p><strong>📞 Điện thoại:</strong> (028) 123 4567</p>
                <p><strong>✉️ Email:</strong> info@pizzahouse.com</p>
                
                <hr className="bg-secondary" />
                
                {/* Giả lập Google Map bằng Iframe */}
                <div className="ratio ratio-16x9 mt-4">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.424167419761!2d106.6991629!3d10.778771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4730635f11%3A0xe247543789b70b4c!2sBitexco%20Financial%20Tower!5e0!3m2!1svi!2s!4v1625000000000" 
                    title="Pizza House Map"
                    style={{ border: 0, borderRadius: '8px' }}
                    allowFullScreen="" 
                    loading="lazy"
                  ></iframe>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Form liên hệ */}
          <Col lg={7}>
            <Form className="p-4 border border-secondary rounded shadow-sm bg-dark">
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="formName">
                    <Form.Label>Họ và Tên</Form.Label>
                    <Form.Control type="text" placeholder="Nhập tên của bạn" className="bg-secondary text-white border-0" />
                  </Form.Group>
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Nhập email" className="bg-secondary text-white border-0" />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="formSubject">
                <Form.Label>Chủ đề</Form.Label>
                <Form.Control type="text" placeholder="Bạn muốn hỏi về vấn đề gì?" className="bg-secondary text-white border-0" />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formMessage">
                <Form.Label>Tin nhắn</Form.Label>
                <Form.Control as="textarea" rows={5} placeholder="Lời nhắn của bạn..." className="bg-secondary text-white border-0" />
              </Form.Group>

              <div className="d-grid">
                <Button variant="danger" size="lg" type="submit">
                  Gửi Tin Nhắn
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;