import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import "../assets/main.css";

const Header = () => {
  return (
    <Navbar bg="light" variant="light">
      <Container>
        <Navbar.Brand href="#home">Weather App</Navbar.Brand>
      </Container>
    </Navbar>
  )
}

export default Header;