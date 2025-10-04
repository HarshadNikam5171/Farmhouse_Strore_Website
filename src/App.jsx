import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UsersPage from "./pages/UsersPage";
import FarmhousesPage from "./pages/FarmhousesPage";
import BookingsPage from "./pages/BookingsPage";
import { Navbar, Container, Nav } from "react-bootstrap";

function App() {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')", // farmhouse scenic background
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Router>
        <Navbar
          bg="dark"
          variant="dark"
          expand="lg"
          className="mb-4 opacity-90"
        >
          <Container>
            <Navbar.Brand href="/">FarmhouseStore</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/users">
                  Users
                </Nav.Link>
                <Nav.Link as={Link} to="/farmhouses">
                  Farmhouses
                </Nav.Link>
                <Nav.Link as={Link} to="/bookings">
                  Bookings
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            borderRadius: "12px",
            padding: "20px",
          }}
        >
          <Routes>
            <Route path="/users" element={<UsersPage />} />
            <Route path="/farmhouses" element={<FarmhousesPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
          </Routes>
        </Container>
      </Router>
    </div>
  );
}

export default App;
