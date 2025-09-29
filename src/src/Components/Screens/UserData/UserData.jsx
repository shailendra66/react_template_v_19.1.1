import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import "./UserData.css";
import { cartContext } from "../../../ContextAPI/Context";

const UserData = () => {
    const { userData, setUserData } = useContext(cartContext)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userData.length === 0) {
            const fetchUsers = async () => {
                try {
                    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
                    setUserData(res.data);
                    toast.success("Users loaded successfully!");
                } catch (err) {
                    toast.error(`Error: ${err.message}`);
                } finally {
                    setLoading(false);
                }
            };
            fetchUsers();
        } else {
            setLoading(false);
        }
    }, []);


    return (
        <>
            <Container className="users-container">
                <h2 className="users-title">Users Data</h2>

                {loading && (
                    <div className="text-center">
                        <Spinner animation="border" variant="primary" />
                    </div>
                )}

                <Row>
                    {!loading &&
                        userData.map((user) => (
                            <Col key={user.id} md={4} className="mb-4">
                                <Card className="user-card">
                                    <Card.Body>
                                        <Card.Title className="user-card-title">{user.name}</Card.Title>
                                        <Card.Subtitle className="mb-2 user-card-subtitle">
                                            {user.email}
                                        </Card.Subtitle>
                                        <Card.Text>
                                            <strong>Company:</strong> {user.company.name} <br />
                                            <strong>City:</strong> {user.address.city}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                </Row>
            </Container>
        </>
    );
};

export default UserData;
