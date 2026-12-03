import React, { useLayoutEffect, useState } from 'react';
import { Container, Card, Form, Button, } from 'react-bootstrap';
import { NavLink, useLocation } from 'react-router-dom';
import { REGISTRATION_ROUTE, LOGIN_ROUTE } from '../utils/constants';

const readViewportHeight = () =>
    Math.round(window.visualViewport?.height ?? window.innerHeight);

const Auth = () => {
    const location = useLocation();
    console.log(location.pathname);
    const isLogin = location.pathname === LOGIN_ROUTE;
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
                   <Card className="p-5" style={{width: 600, height: 330,}}>
                    <h2 className="text-center"> {isLogin ? 'Authorization' : 'Registration'}</h2>
                        <Form className="d-flex flex-column gap-3">
                           <Form.Control className="mt-3" type="email" placeholder="Enter email" />
                           <Form.Control className="mt-3" type="password" placeholder="Enter password" />
                           <div className="d-flex justify-content-between pl-2 pr-2">
                            <div className="col-6 d-flex align-items-center">
                                {isLogin ? <div>
                                    No account?
                                <NavLink style={{textDecoration: 'none', color: 'blue', marginLeft: 5}} to={REGISTRATION_ROUTE}> Register </NavLink>
                                </div> : 
                                <div>
                                    Already have an account?
                                <NavLink style={{textDecoration: 'none', color: 'blue', marginLeft: 5}} to={LOGIN_ROUTE}> Login </NavLink>
                                    
                                </div>}
                            </div>
                            
                            <div className="col-6 d-flex justify-content-end">
                                <Button className="mt-3" variant="outline-dark" type="submit">{isLogin ? 'Login' : 'Registration'}</Button>
                            </div>
                           </div>
                        </Form>
                    </Card>
        </Container>
    );
};

export default Auth;