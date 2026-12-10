import React from 'react';
import { Container, Col, Image, Row, Button, Card } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const DevicePage = () => {
    // const {id} = useParams();
    const device = {id: 1, name: 'iPhone 13', price: 1000, rating: 4.5, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/IPhone_13_vector.svg/500px-IPhone_13_vector.svg.png'};
    const description = [
        {id: 1, processor: 'Apple A15 Bionic', camera: '12MP', screen: '6.1 inches', battery: '3000mAh'},
    ]
    return (
        <Container className="mt-3">
            <Row>
            <Col md={4}>
                <Image src={device.img} width={300} height={300} className="object-fit-contain" />
            </Col>
            <Col md={4}>
                <Row className="d-flex flex-column align-items-center justify-content-center">
                   <div className="fs-3 text-center">{device.name}</div>
                   <div className="d-flex align-items-center justify-content-center" 
                        style={{background: 'url(/assets/star.svg) center / contain no-repeat', width: 240, height: 240}}>
                        <div className="me-2" style={{fontSize: 38}}>{device.rating}</div>
                   </div>
                </Row>
            </Col>
            <Col md={4} className="d-flex flex-column align-items-center justify-content-around">
                <Card className="border-0">
                    <Card.Body>
                        <Card.Text className="fs-4 text-center">{device.price} $</Card.Text>
                        <Button variant="outline-dark" className="w-100">Add to cart</Button>
                    </Card.Body>
                </Card>
            </Col>
            </Row>
        </Container>
    );
};

export default DevicePage;