
import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

function TestUseState() {
  // State hiển thị
  const [username, setUsername] = useState('');
  const [age, setAge] = useState('');

  // State nhập liệu
  const [inputUsername, setInputUsername] = useState('');
  const [inputAge, setInputAge] = useState('');

  // Xử lý khi nhấn Submit
  const handleSubmit = () => {
    setUsername(inputUsername);
    setAge(inputAge);
  };

  return (
    <div>
      <h2>Test useState Hook</h2>

      <Container>
        {/* Username */}
        <Row className="mb-3">
          <Col md={2}>
            <label className="form-label">Username:</label>
          </Col>
          <Col md={4}>
            <input
              type="text"
              className="form-control"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
            />
          </Col>
        </Row>

        {/* Age */}
        <Row className="mb-3">
          <Col md={2}>
            <label className="form-label">Age:</label>
          </Col>
          <Col md={4}>
            <input
              type="number"
              className="form-control"
              value={inputAge}
              onChange={(e) => setInputAge(e.target.value)}
            />
          </Col>
        </Row>

        {/* Submit Button */}
        <Row className="mb-3">
          <Col md={6}>
            <Button variant="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </Col>
        </Row>

        {/* Label hiển thị */}
        <Row>
          <Col md={6}>
            <label className="form-label">
              My name is {username}, age {age}
            </label>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default TestUseState;
