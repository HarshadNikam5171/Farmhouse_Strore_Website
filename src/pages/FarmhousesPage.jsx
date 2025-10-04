import React, { useEffect, useState } from "react";
import {
  getFarmhouses,
  createFarmhouse,
  updateFarmhouse,
  deleteFarmhouse,
} from "../services/farmhouseService";
import { Card, Form, Button, Row, Col } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";

function FarmhousesPage() {
  const [farmhouses, setFarmhouses] = useState([]);
  const [form, setForm] = useState({ name: "", location: "", pricePerDay: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchFarmhouses();
  }, []);

  const fetchFarmhouses = async () => {
    try {
      const res = await getFarmhouses();
      setFarmhouses(res.data);
    } catch (err) {
      alert("Failed to fetch farmhouses");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await updateFarmhouse(editId, form);
      else await createFarmhouse(form);
      setForm({ name: "", location: "", pricePerDay: "" });
      setEditId(null);
      fetchFarmhouses();
    } catch (err) {
      alert(err.response?.data || "Failed to save farmhouse");
    }
  };

  const handleEdit = (f) => {
    setForm(f);
    setEditId(f.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this farmhouse?")) {
      try {
        await deleteFarmhouse(id);
        fetchFarmhouses();
      } catch (err) {
        alert(err.response?.data || "Failed to delete farmhouse");
      }
    }
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,128,0,0.6)), url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85') center/cover fixed",
        minHeight: "100vh",
        padding: "30px",
        borderRadius: "10px",
      }}
    >
      <Card className="mb-4 shadow-lg" style={{ backdropFilter: "blur(8px)" }}>
        <Card.Header className="bg-success text-white fw-bold">
          {editId ? "✏️ Edit Farmhouse" : "🏡 Add New Farmhouse"}
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="g-2 align-items-center">
              <Col md={3}>
                <Form.Control
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  type="text"
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  required
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  type="number"
                  placeholder="Price Per Day"
                  value={form.pricePerDay}
                  onChange={(e) =>
                    setForm({ ...form, pricePerDay: e.target.value })
                  }
                  required
                />
              </Col>
              <Col md="auto">
                <Button
                  type="submit"
                  variant="success"
                  className="px-4 fw-semibold"
                >
                  {editId ? "Update" : "Add"}
                </Button>
              </Col>
              {editId && (
                <Col md="auto">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setForm({ name: "", location: "", pricePerDay: "" });
                      setEditId(null);
                    }}
                  >
                    Cancel
                  </Button>
                </Col>
              )}
            </Row>
          </Form>
        </Card.Body>
      </Card>

      <AnimatePresence>
        <Row xs={1} md={2} lg={3} className="g-4">
          {farmhouses.map((f) => (
            <Col key={f.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="h-100 shadow-lg border-0 farmhouse-card">
                  <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title className="text-success fw-bold">
                      {f.name}
                    </Card.Title>
                    <Card.Text>
                      📍 <strong>Location:</strong> {f.location}
                    </Card.Text>
                    <Card.Text>
                      💰 <strong>Price/Day:</strong> ₹{f.pricePerDay}
                    </Card.Text>
                  </Card.Body>
                  <Card.Footer className="bg-light">
                    <Button
                      size="sm"
                      variant="warning"
                      onClick={() => handleEdit(f)}
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(f.id)}
                    >
                      Delete
                    </Button>
                  </Card.Footer>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </AnimatePresence>
    </div>
  );
}

export default FarmhousesPage;
