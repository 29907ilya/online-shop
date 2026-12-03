import React from 'react';
import { Col, Card, Image } from 'react-bootstrap';

const DeviceItem = ({device}) => {
    console.log(device.name);
        return (
        <Col md={3} key={device.id} className="mt-3">
            <Card className="d-flex justify-content-between border-0" style={{width: 200}}>
                <Image src={device.img} width={200} height={200} className="object-fit-cover" />
                <div className="d-flex justify-content-between">
                    <div>
                        {device.name}
                    </div>
                    <div className="d-flex align-items-center">
                        <div className='me-2'>
                            {device.rating}
                        </div>
                        <img src="/assets/star.svg" width={18} height={18} className="" />
                    </div>
                </div>
            </Card>
        </Col>
    );
};

export default DeviceItem;