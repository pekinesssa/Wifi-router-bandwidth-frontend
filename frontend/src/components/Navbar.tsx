import React from 'react';
import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';


interface NavbarProps {
  searchCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ searchCount }) => {
  return (
    <BootstrapNavbar bg="light" expand="lg" className="mb-4">
      <Container>
        <LinkContainer to="/">
          <BootstrapNavbar.Brand>
            <span className="orange">band</span>
            <span className="violet">width</span>
            <span className="black">.com</span>
          </BootstrapNavbar.Brand>
        </LinkContainer>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/">
              <Nav.Link>Главная</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/services">
              <Nav.Link>Услуги</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/moderator">
              <Nav.Link>Модератор</Nav.Link>
            </LinkContainer>
          </Nav>
          <Nav>
            <Nav.Link disabled>Поисков: {searchCount}</Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
