import React from 'react';
import { ListGroup } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';
import { useContext } from 'react';
import { Context } from '../index';

const TypeBar = observer(() => {
    const {device} = useContext(Context);
    return (
    <ListGroup className="d-flex flex-column">
      {device.types.map(type => (
        <ListGroup.Item 
            style={{ cursor: 'pointer' }}
            key={type.id}
            onClick={() => device.setSelectedType(type)}
            active={type.id === device.selectedType.id}
            variant={type.id === device.selectedType.id ? 'warning' : 'light'}
        >
            {type.name}
        </ListGroup.Item>
      ))}
    </ListGroup>
    );
});

export default TypeBar;