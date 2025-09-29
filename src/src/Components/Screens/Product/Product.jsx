import { useNavigate } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import './Product.css';

export default function Product() {
    const navigate = useNavigate();
    return (
        <Card className="product-card">
            <Card.Body>
                <Card.Title>Wireless Headphones</Card.Title>
                <Card.Text>
                    Experience high-quality sound with deep bass and crystal-clear vocals.
                    Lightweight design, long battery life, and seamless Bluetooth connectivity.
                </Card.Text>
                <h5>$59.99</h5>
                <Button variant="primary" onClick={()=>navigate('/userdata')}>Show Data</Button>
            </Card.Body>
        </Card>
    );
}
