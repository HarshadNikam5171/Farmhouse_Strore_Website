import React, { useState, useEffect } from "react";
import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService";

import { getUsers } from "../services/userService";
import { getFarmhouses } from "../services/farmhouseService";

import { Card, Form, Button, Table, Row, Col } from "react-bootstrap";

function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [farmhouses, setFarmhouses] = useState([]);

  const [form, setForm] = useState({
    userId: "",
    farmhouseId: "",
    startDate: "",
    endDate: "",
    totalPrice: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchBookings();
    fetchUsers();
    fetchFarmhouses();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getBookings();
      setBookings(res.data);
    } catch (err) {
      alert("Failed to fetch bookings");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {}
  };

  const fetchFarmhouses = async () => {
    try {
      const res = await getFarmhouses();
      setFarmhouses(res.data);
    } catch (err) {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await updateBooking(editId, form);
      else await createBooking(form);
      setForm({
        userId: "",
        farmhouseId: "",
        startDate: "",
        endDate: "",
        totalPrice: "",
      });
      setEditId(null);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data || "Failed to save booking");
    }
  };

  const handleEdit = (b) => {
    setForm({
      userId: b.userId,
      farmhouseId: b.farmhouseId,
      startDate: b.startDate,
      endDate: b.endDate,
      totalPrice: b.totalPrice,
    });
    setEditId(b.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this booking?")) {
      try {
        await deleteBooking(id);
        fetchBookings();
      } catch (err) {
        alert(err.response?.data || "Failed to delete booking");
      }
    }
  };

  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          borderRadius: "15px",
          padding: "20px",
          color: "white",
        }}
      >
        <Card
          className="mb-4 shadow-lg"
          style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
        >
          <Card.Header className="bg-warning text-dark fw-bold">
            {editId ? "Edit Booking" : "Add Booking"}
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              <Row className="g-2">
                <Col md={3}>
                  <Form.Select
                    value={form.userId}
                    onChange={(e) =>
                      setForm({ ...form, userId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select User</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.fullName}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
                <Col md={3}>
                  <Form.Select
                    value={form.farmhouseId}
                    onChange={(e) =>
                      setForm({ ...form, farmhouseId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Farmhouse</option>
                    {farmhouses.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
                <Col md={2}>
                  <Form.Control
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                    required
                  />
                </Col>
                <Col md={2}>
                  <Form.Control
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                    required
                  />
                </Col>
                <Col md={1}>
                  <Form.Control
                    type="number"
                    placeholder="Price"
                    value={form.totalPrice}
                    onChange={(e) =>
                      setForm({ ...form, totalPrice: e.target.value })
                    }
                    required
                  />
                </Col>
                <Col md={1}>
                  <Button type="submit" variant="warning">
                    {editId ? "Update" : "Add"}
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        <div className="table-responsive">
          <Table striped bordered hover variant="light" className="shadow-sm">
            <thead className="table-warning text-center">
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Farmhouse</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Total Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center align-middle">
              {bookings.map((b) => {
                const user = users.find((u) => u.id === b.userId);
                const farmhouse = farmhouses.find(
                  (f) => f.id === b.farmhouseId
                );
                return (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td>{user ? user.fullName : b.userId}</td>
                    <td>{farmhouse ? farmhouse.name : b.farmhouseId}</td>
                    <td>{b.startDate}</td>
                    <td>{b.endDate}</td>
                    <td>₹{b.totalPrice}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="warning"
                        onClick={() => handleEdit(b)}
                        className="me-2"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleDelete(b.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default BookingsPage;
