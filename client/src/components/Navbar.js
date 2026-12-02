import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { SHOP_ROUTE, LOGIN_ROUTE, REGISTRATION_ROUTE, ADMIN_ROUTE } from '../utils/constants';
import { useContext } from 'react';
import { Context } from '../index';
import { observer } from 'mobx-react-lite';

const NavbarComponent = observer(() => {
    const {user} = useContext(Context);
    const isAuth = user.isAuth;
    const navigate = useNavigate();
    const logout = () => {
        user.setIsAuth(false);
        user.setUser({});
        navigate(LOGIN_ROUTE);
    }
    return (
        <Navbar bg="dark" data-bs-theme="dark">
        <Container className="d-flex justify-content-between align-items-center">
            <NavLink to={SHOP_ROUTE} className="text-white text-decoration-none">Device Shop</NavLink>  
            {
                isAuth ?
                <Nav>
                    <>
                <Button variant="outline-light" onClick={() => navigate(ADMIN_ROUTE)} className="text-white text-decoration-none">Admin panel</Button>
                <Button variant="outline-light" onClick={logout} className="text-white text-decoration-none">Logout</Button>
                </>
                </Nav>
                :
                <Nav>
                    <Button variant="outline-light" onClick={() => navigate(LOGIN_ROUTE)} className="text-white text-decoration-none">Login</Button>
                    <Button variant="outline-light" onClick={() => navigate(REGISTRATION_ROUTE)} className="text-white text-decoration-none">Register</Button>
                </Nav>
            }
        </Container>
      </Navbar>
    );
});

export default NavbarComponent;