import React from 'react';
import { Col, Card, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const DeviceItem = ({device}) => {
    const navigate = useNavigate();
        return (
        <Col md={3} key={device.id} className="mt-3">
            <Card className="d-flex justify-content-between border-0" style={{width: 200, cursor: 'pointer'}} onClick={() => navigate(`/device/${device.id}`, {state: device.id})}>
                <Card.Img src={device.img} width={200} height={200} className="object-fit-contain" />
                <div className="d-flex justify-content-between text-black-50">
                    <div>
                        Phone
                    </div>
                    <div className="d-flex align-items-center">
                        <div className='me-2'>
                            {device.rating}
                        </div>
                        <img src="/assets/star.svg" width={18} height={18} className="" />
                    </div>
                </div>
                <div>
                    {device.name}
                </div>
            </Card>
        </Col>
    );
};

export default DeviceItem;