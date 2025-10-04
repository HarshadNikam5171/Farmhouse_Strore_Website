import React, { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userService";
import { Card, Form, Button, Table } from "react-bootstrap";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      alert("Failed to fetch users");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await updateUser(editId, form);
      else await createUser(form);
      setForm({ fullName: "", email: "", phone: "" });
      setEditId(null);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data || "Failed to save user");
    }
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditId(user.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background:
          "linear-gradient(135deg, rgba(0,123,255,0.7), rgba(0,212,255,0.7)), url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        animation: "moveBg 20s ease-in-out infinite alternate",
      }}
    >
      <style>
        {`
          @keyframes moveBg {
            from { background-position: center top; }
            to { background-position: center bottom; }
          }
        `}
      </style>

      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          borderRadius: "15px",
          padding: "25px",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(6px)",
        }}
      >
        <Card
          className="mb-4 shadow-lg"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderRadius: "12px",
          }}
        >
          <Card.Header className="bg-primary text-white fw-bold">
            {editId ? "Edit User" : "Add User"}
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-2">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </Form.Group>

              <Button type="submit" variant="primary">
                {editId ? "Update" : "Add"} User
              </Button>
            </Form>
          </Card.Body>
        </Card>

        <div className="table-responsive">
          <Table
            striped
            bordered
            hover
            className="shadow-sm"
            style={{ backgroundColor: "white", borderRadius: "10px" }}
          >
            <thead className="table-primary text-center">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center align-middle">
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.fullName}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      onClick={() => handleEdit(u)}
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default UsersPage;
