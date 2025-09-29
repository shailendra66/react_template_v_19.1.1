import './Footer.css';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="custom-footer">
      <Container>
        <Row>
          <Col md={6}>
            <p>&copy; 2025 MyApp. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-end">
            <p>Privacy Policy | Terms of Service</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
