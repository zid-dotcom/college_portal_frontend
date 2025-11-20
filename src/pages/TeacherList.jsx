import React, { useEffect, useState } from "react";
import { getallteachersApi, deleteteacherAPI } from "../services/allApis";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";

function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await getallteachersApi();
      setTeachers(res.data || []);
    } catch (err) {
      console.error("Failed to fetch teachers:", err);
      alert("Failed to load teachers — check console.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleDelete = async (teacher) => {
    const confirmDelete = window.confirm(
      `Delete "${teacher.name}" (Employee ID: ${teacher.employeeId})? This cannot be undone.`
    );
    if (!confirmDelete) return;

    // optimistic UI
    const previous = [...teachers];
    setDeletingId(teacher._id);
    setTeachers((prev) => prev.filter((t) => t._id !== teacher._id));

    try {
      const res = await deleteteacherAPI(teacher._id);
      console.log("Delete response:", res?.data ?? res);
      alert(`${teacher.name} deleted.`);
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed — see console.");
      setTeachers(previous); // rollback
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container mt-4" style={{ minHeight: "80vh" }}>
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="fw-bold mb-4">Teachers</h2>
        <Link to={"/add-teacher"} className="btn btn-outline-success">
          Add teacher +
        </Link>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : teachers.length === 0 ? (
        <h5 className="text-center text-muted mt-4">No teachers found.</h5>
      ) : (
        <Row className="g-4 mt-3">
          {teachers.map((t) => (
            <Col key={t._id} xs={12} sm={6} md={4} lg={3}>
              <Card className="shadow-sm border-0 rounded-4 h-100 p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 className="fw-bold mb-1">{t.name}</h6>
                    <small className="text-muted">ID: {t.employeeId}</small>
                  </div>

                  <div className="d-flex gap-2">
                    <Link to={`/editteacher/${t._id}`} title="Edit teacher">
                      <Button variant="outline-primary" size="sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M12.146.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1 0 .708l-9.793 9.793a.5.5 0 0 1-.233.13l-4 1a.5.5 0 0 1-.607-.607l1-4a.5.5 0 0 1 .13-.232L12.146.146zM11.207 2L3 10.207V13h2.793L14 4.793 11.207 2z"/>
                        </svg>
                      </Button>
                    </Link>

                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(t)}
                      disabled={deletingId === t._id}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 5h4a.5.5 0 0 1 .5.5V6h1v8.5A1.5 1.5 0 0 1 10 16H6a1.5 1.5 0 0 1-1.5-1.5V6h1v-.5zM4.118 4 4 4.059V4.5A1.5 1.5 0 0 0 5.5 6h5A1.5 1.5 0 0 0 12 4.5v-.441L11.882 4H4.118zM2.5 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V3h-11V3z"/>
                      </svg>
                    </Button>
                  </div>
                </div>

                <p className="mb-1 small"><strong>Subject:</strong> {t.subject || "-"}</p>
                <p className="mb-1 small"><strong>Email:</strong> {t.email || "-"}</p>
                <p className="mb-1 small"><strong>Phone:</strong> {t.phone || "-"}</p>

                <div className="mt-auto text-muted small">
                  <div>Created: {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : "-"}</div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default TeacherList;
