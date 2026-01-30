//StudentList.jsx dùng để hiển thị danh sách sinh viên, dữ liệu của
//các sinh viên được lấy từ studentData.js
import React from 'react';
import Student from './Student';
import { studentLists } from '../data/studentData';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
function StudentList() {
    {/* Sử dụng hàm map để lặp qua mảng studentLists, dữ liệu được chứa trong Container React-bootstrap */}
    return (
      <Container className="my-5">
            <h2 className="text-center mb-4">Danh Sách Sinh Viên</h2>
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {studentLists.map((student) => (
                    <Col key={student.id} className="d-flex">
                        <Student student={student} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}   
export default StudentList;
