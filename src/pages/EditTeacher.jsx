import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { getteacherbyIdApi, updateteacherbyIdApi } from "../services/allApis";

function EditTeacher() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [inp, setInp] = useState({
    name: "",
    employeeId: "",
    subject: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const res = await getteacherbyIdApi(id);
        const t = res.data;
        if (!t) {
          alert("Teacher not found.");
          navigate("/teachers");
          return;
        }
        if (!mounted) return;
        setInp({
          name: t.name || "",
          employeeId: t.employeeId || "",
          subject: t.subject || "",
          email: t.email || "",
          phone: t.phone || "",
        });
      } catch (err) {
        console.error("Failed to load teacher:", err);
        alert("Failed to load teacher — check console.");
        navigate("/teachers");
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

  const handleSave = async () => {
    const { name, employeeId, subject, email, phone } = inp;
    if (!name || !employeeId) {
      alert("Name and Employee ID are required.");
      return;
    }

    try {
      setSaving(true);
      const payload = { name, employeeId, subject, email, phone };
      const res = await updateteacherbyIdApi(id, payload);
      console.log("Update response:", res?.data ?? res);
      alert("Teacher updated successfully.");
      navigate("/teachers");
    } catch (err) {
      console.error("Update failed:", err);
      if (err.response) {
        alert("Server: " + (err.response.data?.message || JSON.stringify(err.response.data)));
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
      <div className="row shadow-lg border rounded-4 p-4 w-100" style={{ maxWidth: "850px" }}>
        <div className="col-md-5 d-flex align-items-center justify-content-center mb-4 mb-md-0">
          <img src="https://cdn-icons-png.flaticon.com/512/2206/2206368.png" alt="Teacher" className="img-fluid rounded" />
        </div>

        <div className="col-md-7">
          <h3 className="fw-bold mb-4 text-center">Edit Teacher</h3>

          <FloatingLabel label="Full Name" className="mb-3">
            <Form.Control value={inp.name} onChange={(e) => setInp({ ...inp, name: e.target.value })} type="text" placeholder="Name" />
          </FloatingLabel>

          <FloatingLabel label="Employee ID" className="mb-3">
            <Form.Control value={inp.employeeId} onChange={(e) => setInp({ ...inp, employeeId: e.target.value })} type="text" placeholder="Employee ID" />
          </FloatingLabel>

          <FloatingLabel label="Subject" className="mb-3">
            <Form.Control value={inp.subject} onChange={(e) => setInp({ ...inp, subject: e.target.value })} type="text" placeholder="Subject" />
          </FloatingLabel>

          <FloatingLabel label="Email" className="mb-3">
            <Form.Control value={inp.email} onChange={(e) => setInp({ ...inp, email: e.target.value })} type="email" placeholder="Email" />
          </FloatingLabel>

          <FloatingLabel label="Phone" className="mb-3">
            <Form.Control value={inp.phone} onChange={(e) => setInp({ ...inp, phone: e.target.value })} type="text" placeholder="Phone" />
          </FloatingLabel>

          <div className="d-grid mt-3">
            <Button disabled={saving} onClick={handleSave} variant="primary" size="lg">
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditTeacher;
