import React from 'react';
import { ListGroup } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';
import { useContext } from 'react';
import { Context } from '../index';

const BrandBar = observer(() => {
    const {device} = useContext(Context);
    return (
        <ListGroup horizontal className="d-flex flex-wrap">
            {device.brands.map(brand => (
                <ListGroup.Item 
                key={brand.id}
                style={{ cursor: 'pointer'}}
                onClick={() => device.setSelectedBrand(brand)}
                active={brand.id === device.selectedBrand.id}
                variant={brand.id === device.selectedBrand.id ? 'dark' : 'light'}
                >{brand.name}</ListGroup.Item>
            ))}
        </ListGroup>
    );
});

export default BrandBar;