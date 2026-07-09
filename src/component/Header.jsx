import { useContext } from "react"
import { Button, Container, Nav, Navbar } from "react-bootstrap"
import { FaShoppingBasket } from "react-icons/fa"
import { Link, NavLink } from "react-router"
import { BasketContext } from "../provider/context"

function Header() {
    const {basket, setShow} = useContext(BasketContext)
    return (
        <header>
            <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary fixed-top">
                <Container>
                    <Navbar.Brand href="/">
                        <img alt="" src="./assets/logo.png" width="50" height="50" className="d-inline-block align-center" />{' '}
                        Pizza App
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <NavLink to="/main" className="nav-link">Ana səhifə</NavLink>
                            <NavLink to="/menu" className="nav-link">Menyu</NavLink>
                            <NavLink to="/contact" className="nav-link">Əlaqə</NavLink>
                        </Nav>
                        <Nav>
                            <Button onClick={() => setShow(true)} variant="outline-warning" className="position-relative">
                                <FaShoppingBasket />
                                 <span className="position-absolute start-100 translate-middle badge rounded-pill bg-danger">
                                    {basket.length}
                                </span>
                            </Button>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    )
}

export default Header