import React from 'react';
import { Container, Row, Col, Button, Card, Carousel } from 'react-bootstrap';
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { CiFacebook } from "react-icons/ci";

// Import images from assets/images folder
import slide1 from '../../../assets/images/slider1.jpg';
import slide2 from '../../../assets/images/slider2.jpg';
import slide3 from '../../../assets/images/slider3.jpg';
import slide4 from '../../../assets/images/slider4.jpg';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <Container>

        {/* 🔄 Image Slider Section */}
        <Carousel className="home-carousel">
          <Carousel.Item>
            <img className="d-block w-100" src={slide1} alt="First slide" />
            <Carousel.Caption>
              <h3>Fast Development</h3>
              <p>Build and reload instantly with Vite.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={slide2} alt="Second slide" />
            <Carousel.Caption>
              <h3>Modular Components</h3>
              <p>Design reusable blocks for scalable apps.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={slide3} alt="Third slide" />
            <Carousel.Caption>
              <h3>Responsive Layout</h3>
              <p>Bootstrap grid makes it mobile-friendly.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={slide4} alt="Third slide" />
            <Carousel.Caption>
              <h3>Responsive Layout</h3>
              <p>Bootstrap grid makes it mobile-friendly.</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        {/* 🔷 Existing Welcome Section */}
        <Row className="justify-content-center text-center mt-5">
          <Col md={8}>
            <h1 className="homepage-title">Welcome to MyApp</h1>
            <CiFacebook className="social-icon" />
            <p className="homepage-subtitle">
              A modern React application built with Vite and React-Bootstrap.
              Fast, responsive, and easy to extend.
            </p>
            <Button variant="primary" size="lg" onClick={() => navigate('/products')}>
              Get Started
            </Button>
          </Col>
        </Row>

        {/* 🔶 Feature Cards Section */}
        <Row className="mt-5">
          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>Fast Setup</Card.Title>
                <Card.Text>
                  Vite ensures lightning-fast development with instant reloads and optimized builds.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>Reusable Components</Card.Title>
                <Card.Text>
                  Build once, use everywhere. Modular design for scalable projects.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>Responsive Design</Card.Title>
                <Card.Text>
                  Powered by Bootstrap’s grid system for mobile-friendly layouts.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
