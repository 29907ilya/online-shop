import React, { useLayoutEffect, useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';

const readViewportHeight = () =>
    Math.round(window.visualViewport?.height ?? window.innerHeight);

const Auth = () => {
    const [viewportHeight, setViewportHeight] = useState(readViewportHeight);

    useLayoutEffect(() => {
        const updateHeight = () => setViewportHeight(readViewportHeight());
        updateHeight();
        window.addEventListener('resize', updateHeight);
        window.visualViewport?.addEventListener('resize', updateHeight);
        return () => {
            window.removeEventListener('resize', updateHeight);
            window.visualViewport?.removeEventListener('resize', updateHeight);
        };
    }, []);

    return (
        <Container
            className="d-flex justify-content-center align-items-center"
            style={{height: viewportHeight - 56}}
            >
                   <Card className="p-5" style={{width: 600, height: 300}}>
                    <h2 className="m-auto">Authorization</h2>
                        <Form className="d-flex flex-column gap-3">
                           <Form.Control className="mt-3" type="email" placeholder="Enter email" />
                           <Form.Control className="mt-3" type="password" placeholder="Enter password" />
                           <Button className="mt-3" variant="outline-dark" type="submit">Login</Button>
                           <Button className="mt-3" variant="outline-dark" type="submit">Registration</Button>
                        </Form>
                    </Card>
        </Container>
    );
};

export default Auth;