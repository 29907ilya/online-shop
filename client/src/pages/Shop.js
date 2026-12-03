import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import TypeBar from './TypeBar';
import BrandBar from './BrandBar';
import DeviceList from './DeviceList';

const Shop = () => {
    return (
        <Container className="mt-3">
            <Row className="">
                <Col md={2}>
                    <TypeBar />
                </Col>
                <Col md={9} className="d-flex flex-column flex-wrap">
                    <BrandBar />
                    <DeviceList />
                </Col>
            </Row>
        </Container>
    );
};

export default Shop;