// src/pages/Editstudent.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import {
  getallstudentsApi,
  updatestudentbyIdApi, // <- your provided API wrapper
} from "../services/allApis";

function Editstudent() {
  const { id } = useParams(); // expects route param named "id"
  const navigate = useNavigate();

  const [inp, setinp] = useState({
    name: "",
    rollNumber: "",
    admissionNo: "",
    className: "",
    section: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    // image not updated here (see note below)
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // load student (uses GET /get and finds by id)
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getallstudentsApi();
        const students = res?.data || [];
        const student = students.find((s) => s._id === id || s._id === String(id));
        if (!student) {
          alert("Student not found.");
          navigate("/students", { replace: true }); // change path if you use different list route
          return;
        }
        if (!mounted) return;
        // map backend keys to local state keys (adjust if needed)
        setinp({
          name: student.name || "",
          rollNumber: student.rollNumber || "",
          admissionNo: student.admissionNo || "",
          className: student.className || "",
          section: student.section || "",
          email: student.email || "",
          phone: student.phone || "",
          dob: student.dob || "",
          address: student.address || "",
        });
      } catch (err) {
        console.error("Error loading student:", err);
        alert("Failed to load student — check console.");
        navigate("/students", { replace: true });
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async () => {
    // basic validation (adjust as needed)
    const {
      name,
      rollNumber,
      admissionNo,
      className,
      section,
      email,
      phone,
      dob,
      address,
    } = inp;

    if (
      !name ||
      !rollNumber ||
      !admissionNo ||
      !className ||
      !section ||
      !email ||
      !phone ||
      !dob ||
      !address
    ) {
      alert("Please fill all fields before saving.");
      return;
    }

    try {
      setSaving(true);
      const payload = { ...inp }; // JSON payload (your updatestudentbyIdApi uses axios.put)
      const res = await updatestudentbyIdApi(id, payload);
      console.log("Update response:", res?.data ?? res);
      alert("Student updated successfully.");
      // navigate back to list (change path if different)
      navigate("/students");
    } catch (err) {
      console.error("Update failed:", err);
      if (err.response) {
        alert(
          "Server error: " +
            (err.response.data?.message || JSON.stringify(err.response.data))
        );
      } else {
        alert("Update failed — check console.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div className="container d-flex justify-content-center align-items-center mt-3" style={{ minHeight: "85vh" }}>
      <div className="row shadow-lg border rounded-4 p-4 w-100" style={{ maxWidth: "900px" }}>
        <div className="col-12">
          <h3 className="fw-bold mb-4 text-center">Edit Student</h3>

          <FloatingLabel label="Full Name" className="mb-3">
            <Form.Control value={inp.name} onChange={(e) => setinp({ ...inp, name: e.target.value })} type="text" placeholder="Enter full name" />
          </FloatingLabel>

          <FloatingLabel label="Roll Number" className="mb-3">
            <Form.Control value={inp.rollNumber} onChange={(e) => setinp({ ...inp, rollNumber: e.target.value })} type="text" placeholder="Roll Number" />
          </FloatingLabel>

          <FloatingLabel label="Admission Number" className="mb-3">
            <Form.Control value={inp.admissionNo} onChange={(e) => setinp({ ...inp, admissionNo: e.target.value })} type="text" placeholder="Admission Number" />
          </FloatingLabel>

          <FloatingLabel label="Class / Year" className="mb-3">
            <Form.Control value={inp.className} onChange={(e) => setinp({ ...inp, className: e.target.value })} type="text" placeholder="10-A or B.Tech-3" />
          </FloatingLabel>

          <FloatingLabel label="Section" className="mb-3">
            <Form.Control value={inp.section} onChange={(e) => setinp({ ...inp, section: e.target.value })} type="text" placeholder="A / B / C" />
          </FloatingLabel>

          <FloatingLabel label="Email Address" className="mb-3">
            <Form.Control value={inp.email} onChange={(e) => setinp({ ...inp, email: e.target.value })} type="email" placeholder="name@example.com" />
          </FloatingLabel>

          <FloatingLabel label="Phone Number" className="mb-3">
            <Form.Control value={inp.phone} onChange={(e) => setinp({ ...inp, phone: e.target.value })} type="text" placeholder="Phone Number" />
          </FloatingLabel>

          <FloatingLabel label="Date of Birth" className="mb-3">
            <Form.Control value={inp.dob} onChange={(e) => setinp({ ...inp, dob: e.target.value })} type="date" />
          </FloatingLabel>

          <FloatingLabel label="Address" className="mb-3">
            <Form.Control value={inp.address} onChange={(e) => setinp({ ...inp, address: e.target.value })} as="textarea" style={{ height: "90px" }} placeholder="Address" />
          </FloatingLabel>

          <div className="d-grid mt-3">
            <Button disabled={saving} onClick={handleSubmit} variant="primary" size="lg">
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Editstudent;
