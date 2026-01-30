import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function Student( {student}){
    
    console.log(student);
    return(
    <>
    <Card className="h-100 text-center shadow-sm">
      <Card.Img variant="top" src={student.avatar}  style={{ height: '280px', objectFit: 'cover' }}/>
      <Card.Body className="d-flex flex-column">
        <Card.Title>
            {student.id}</Card.Title>
        <Card.Text>
          {student.name} - Age: {student.age} - Grade: {student.grade}
        </Card.Text>
        <Button variant="primary" className="mt-auto mb-2 mx-auto" style={{ width: 'fit-content' }}>View Details</Button>
      </Card.Body>
    </Card>
    </>
    );
}
export default Student;

