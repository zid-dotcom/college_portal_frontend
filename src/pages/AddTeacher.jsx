



import React, { useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { addteacherApi } from "../services/allApis";
import { useNavigate } from "react-router-dom";

function AddTeacher() {
    const nav=useNavigate()
  const [inp, setInp] = useState({
    name: "",
    employeeId: "",
    subject: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const { name, employeeId, subject, email, phone } = inp;

    if (!name || !employeeId) {
      alert("Name and Employee ID are required.");
      return;
    }

    const payload = { name, employeeId, subject, email, phone };
    console.log("Payload:", payload);

    try {
      setLoading(true);
      const response = await addteacherApi(payload);
      console.log("Teacher added:", response.data);
      alert("Teacher added successfully!");
      nav('/teachers')

      setInp({
        name: "",
        employeeId: "",
        subject: "",
        email: "",
        phone: "",
      });

    } catch (error) {
      console.error("Add teacher error:", error);

      if (error.response) {
        const serverMsg =
          error.response.data?.message ||
          error.response.data ||
          "Error occurred";

        alert("Server response: " + serverMsg);
      } else {
        alert("Request failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center mt-3"
      style={{ minHeight: "85vh" }}
    >
      <div className="row shadow-lg border rounded-4 p-4 w-100" style={{ maxWidth: "850px" }}>
        
        <div className="col-md-5 d-flex align-items-center justify-content-center mb-4 mb-md-0">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2206/2206368.png"
            alt="Teacher"
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-7">
          <h3 className="fw-bold mb-4 text-center">Add New Teacher</h3>

          <FloatingLabel label="Full Name" className="mb-3">
            <Form.Control
              value={inp.name}
              onChange={(e) => setInp({ ...inp, name: e.target.value })}
              type="text"
              placeholder="Enter name"
            />
          </FloatingLabel>

          <FloatingLabel label="Employee ID" className="mb-3">
            <Form.Control
              value={inp.employeeId}
              onChange={(e) => setInp({ ...inp, employeeId: e.target.value })}
              type="text"
              placeholder="Employee ID"
            />
          </FloatingLabel>

          <FloatingLabel label="Subject" className="mb-3">
            <Form.Control
              value={inp.subject}
              onChange={(e) => setInp({ ...inp, subject: e.target.value })}
              type="text"
              placeholder="Subject"
            />
          </FloatingLabel>

          <FloatingLabel label="Email" className="mb-3">
            <Form.Control
              value={inp.email}
              onChange={(e) => setInp({ ...inp, email: e.target.value })}
              type="email"
              placeholder="Email"
            />
          </FloatingLabel>

          <FloatingLabel label="Phone Number" className="mb-3">
            <Form.Control
              value={inp.phone}
              onChange={(e) => setInp({ ...inp, phone: e.target.value })}
              type="text"
              placeholder="Phone Number"
            />
          </FloatingLabel>

          <div className="d-grid mt-3">
            <Button onClick={handleSubmit} variant="primary" size="lg" disabled={loading}>
              {loading ? "Adding..." : "Add Teacher"}
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddTeacher;
