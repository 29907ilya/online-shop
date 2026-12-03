import React from 'react';
import { Container, Col, Image } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const DevicePage = () => {
    const {id} = useParams();
    console.log(id);
    return (
        <Container>
            {/* <Col md={4}>
                <Image src={device.img} width={300} height={300} />
            </Col>
            <Col md={4}>
                <h2>{device.name}</h2>
                <div className="d-flex align-items-center">
                    <div className="me-2">{device.rating}</div>
                </div>
            </Col>
            <Col md={4}>
                <h4>{device.price} $</h4>
            </Col> */}
        </Container>
    );
};

export default DevicePage;