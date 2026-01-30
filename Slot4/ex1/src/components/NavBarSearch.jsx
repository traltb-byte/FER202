import React from 'react';
import { Navbar, Nav, Form, FormControl, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavBarSearch = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
      <Container fluid>
        {/* Tên thương hiệu / Logo */}
        <Navbar.Brand href="#home" className="fw-bold fs-3" style={{ fontFamily: 'serif' }}>
          Pizza House
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          {/* Các liên kết điều hướng */}
          {/*Sửa liên kết điều hướng*/}
          <Nav className="me-auto my-2 my-lg-0">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About Us</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>

          {/* Thanh tìm kiếm bên phải */}
          <Form className="d-flex">
            <FormControl
              type="search"
              placeholder="Search"
              className="me-0"
              aria-label="Search"
              style={{ borderRadius: '4px 0 0 4px' }}
            />
            <Button 
              variant="danger" 
              style={{ borderRadius: '0 4px 4px 0', backgroundColor: '#dc3545' }}
            >
              <i className="bi bi-search"></i> {/* Sử dụng icon nếu cần */}
              <span style={{ fontWeight: 'bold' }}>🔍</span>
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBarSearch;