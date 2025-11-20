



// // // src/pages/StudentList.jsx
// // import React, { useEffect, useState } from "react";
// // import { getallstudentsApi, deletestudentAPI } from "../services/allApis";
// // import Card from "react-bootstrap/Card";
// // import Spinner from "react-bootstrap/Spinner";
// // import Row from "react-bootstrap/Row";
// // import Col from "react-bootstrap/Col";
// // import { Link } from "react-router-dom";
// // import Button from "react-bootstrap/Button";

// // function StudentList() {
// //   const [students, setStudents] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [deletingId, setDeletingId] = useState(null);

// //   const getStudents = async () => {
// //     try {
// //       const response = await getallstudentsApi();
// //       console.log("Students fetched:", response.data);
// //       setStudents(response.data || []);
// //     } catch (error) {
// //       console.error("Error fetching students:", error);
// //       alert("Failed to load students.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     getStudents();
// //   }, []);

// //   const handleDelete = async (student) => {
// //     const confirmDelete = window.confirm(
// //       `Are you sure you want to delete "${student.name}"? This action cannot be undone.`
// //     );
// //     if (!confirmDelete) return;

// //     const previous = [...students];
// //     setDeletingId(student._id);
// //     setStudents((prev) => prev.filter((s) => s._id !== student._id));

// //     try {
// //       const res = await deletestudentAPI(student._id);
// //       console.log("Delete response:", res?.data ?? res);
// //       alert(`${student.name} deleted successfully.`);
// //     } catch (err) {
// //       console.error("Delete failed:", err);
// //       alert("Delete failed — see console for details.");
// //       // rollback on failure
// //       setStudents(previous);
// //     } finally {
// //       setDeletingId(null);
// //     }
// //   };

// //   const placeholder = "https://via.placeholder.com/400x300.png?text=No+Photo";

// //   return (
// //     <>
// //       <div className="container mt-4" style={{ minHeight: "80vh" }}>
// //         <div className="d-flex justify-content-between align-items-center">
// //           <h2 className="fw-bold mb-4">Student Details List</h2>
// //           <Link to={"/add-student"} className="btn btn-outline-success">
// //             Add student +
// //           </Link>
// //         </div>

// //         {/* Loading Spinner */}
// //         {loading && (
// //           <div className="d-flex justify-content-center mt-5">
// //             <Spinner animation="border" variant="primary" />
// //           </div>
// //         )}

// //         {/* No Students */}
// //         {!loading && students.length === 0 && (
// //           <h5 className="text-center text-muted mt-4">No students found.</h5>
// //         )}

// //         {/* Cards Grid */}
// //         <Row className="g-4 mt-3">
// //           {students.map((s) => {
// //             // prefer absolute URL if backend returns relative path like "/uploads/..."
// //             const rawImg = s.image || s.photo || s.avatar;
// //             const imgUrl = rawImg
// //               ? rawImg.startsWith("http")
// //                 ? rawImg
// //                 : `${window.location.origin}${rawImg}`
// //               : placeholder;

// //             return (
// //               <Col key={s._id} xs={12} sm={6} md={4} lg={3}>
// //                 <Card className="shadow-sm border-0 rounded-4 h-100 overflow-hidden">
// //                   {/* image area */}
// //                   <div style={{ height: 160, overflow: "hidden" }}>
// //                     <img
// //                       src={imgUrl}
// //                       alt={s.name}
// //                       style={{ width: "100%", height: "100%", objectFit: "cover" }}
// //                       onError={(e) => {
// //                         e.currentTarget.onerror = null;
// //                         e.currentTarget.src = placeholder;
// //                       }}
// //                     />
// //                   </div>

// //                   <Card.Body className="d-flex flex-column">
// //                     <div className="d-flex justify-content-between align-items-start">
// //                       <h5 className="fw-bold mb-2">{s.name}</h5>

// //                       <div className="d-flex gap-2">
// //                         {/* Edit button -> navigates to /editstudent/:id */}
// //                         <Link to={`/editstudent/${s._id}`} title="Edit student">
// //                           <Button variant="outline-primary" size="sm">
// //                             <svg
// //                               xmlns="http://www.w3.org/2000/svg"
// //                               width="16"
// //                               height="16"
// //                               fill="currentColor"
// //                               className="bi bi-pencil"
// //                               viewBox="0 0 16 16"
// //                             >
// //                               <path d="M12.146.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1 0 .708l-9.793 9.793a.5.5 0 0 1-.233.13l-4 1a.5.5 0 0 1-.607-.607l1-4a.5.5 0 0 1 .13-.232L12.146.146zM11.207 2L3 10.207V13h2.793L14 4.793 11.207 2z"/>
// //                             </svg>
// //                           </Button>
// //                         </Link>

// //                         {/* Trash button */}
// //                         <Button
// //                           variant="outline-danger"
// //                           size="sm"
// //                           onClick={() => handleDelete(s)}
// //                           disabled={deletingId === s._id}
// //                           title="Delete student"
// //                         >
// //                           <svg
// //                             xmlns="http://www.w3.org/2000/svg"
// //                             width="16"
// //                             height="16"
// //                             fill="currentColor"
// //                             className="bi bi-trash"
// //                             viewBox="0 0 16 16"
// //                           >
// //                             <path d="M5.5 5.5A.5.5 0 0 1 6 5h4a.5.5 0 0 1 .5.5V6h1v8.5A1.5 1.5 0 0 1 10 16H6a1.5 1.5 0 0 1-1.5-1.5V6h1v-.5zM4.118 4 4 4.059V4.5A1.5 1.5 0 0 0 5.5 6h5A1.5 1.5 0 0 0 12 4.5v-.441L11.882 4H4.118zM2.5 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V3h-11V3z"/>
// //                           </svg>
// //                         </Button>
// //                       </div>
// //                     </div>

// //                     <p className="mb-1"><strong>Roll:</strong> {s.rollNumber}</p>
// //                     <p className="mb-1"><strong>Admission:</strong> {s.admissionNo}</p>
// //                     <p className="mb-1"><strong>Class:</strong> {s.className}</p>
// //                     <p className="mb-1"><strong>Section:</strong> {s.section}</p>
// //                     <p className="mb-1"><strong>Email:</strong> {s.email}</p>
// //                     <p className="mb-1"><strong>Phone:</strong> {s.phone}</p>
// //                     <p className="mb-1"><strong>DOB:</strong> {s.dob}</p>

// //                     <Card.Text className="mt-2 text-muted small">{s.address}</Card.Text>
// //                   </Card.Body>
// //                 </Card>
// //               </Col>
// //             );
// //           })}
// //         </Row>
// //       </div>
// //     </>
// //   );
// // }

// // export default StudentList;





// import React, { useEffect, useState } from "react";
// import { getallstudentsApi, deletestudentAPI } from "../services/allApis";
// import Card from "react-bootstrap/Card";
// import Spinner from "react-bootstrap/Spinner";
// import Row from "react-bootstrap/Row";
// import Col from "react-bootstrap/Col";
// import { Link } from "react-router-dom";
// import Button from "react-bootstrap/Button";

// function StudentList() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [deletingId, setDeletingId] = useState(null);

//   const getStudents = async () => {
//     try {
//       const response = await getallstudentsApi();
//       setStudents(response.data || []);
//     } catch (error) {
//       alert("Failed to load students.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getStudents();
//   }, []);

//   const handleDelete = async (student) => {
//     const confirmDelete = window.confirm(
//       `Delete "${student.name}"? This action cannot be undone.`
//     );
//     if (!confirmDelete) return;

//     const previous = [...students];
//     setDeletingId(student._id);
//     setStudents((prev) => prev.filter((s) => s._id !== student._id));

//     try {
//       await deletestudentAPI(student._id);
//       alert("Deleted successfully");
//     } catch (err) {
//       alert("Delete failed");
//       setStudents(previous);
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   const placeholder = "https://via.placeholder.com/400x300.png?text=No+Photo";

//   return (
//     <div className="container mt-4" style={{ minHeight: "80vh" }}>
//       <div className="d-flex justify-content-between align-items-center">
//         <h2 className="fw-bold mb-4">Student Details List</h2>
//         <Link to={"/add-student"} className="btn btn-outline-success">
//           Add student +
//         </Link>
//       </div>

//       {loading && (
//         <div className="d-flex justify-content-center mt-5">
//           <Spinner animation="border" />
//         </div>
//       )}

//       {!loading && students.length === 0 && (
//         <h5 className="text-center text-muted mt-4">No students found.</h5>
//       )}

//       <Row className="g-4 mt-3">
//         {students.map((s) => {
//           const rawImg = s.image;
//           const imgUrl = rawImg
//             ? rawImg.startsWith("http")
//               ? rawImg
//               : `${window.location.origin}${rawImg}`
//             : placeholder;

//           return (
//             <Col key={s._id} xs={12} sm={6} md={4} lg={3}>
//               <Card className="shadow-sm border-0 rounded-4 h-100">

//                 {/* IMAGE TOP - NO SPACE */}
//                 <div style={{ height: 150, overflow: "hidden" }}>
//                   <img
//                     src={imgUrl}
//                     alt={s.name}
//                     style={{
//                       width: "100%",
//                       height: "100%",
//                       objectFit: "cover",
//                       display: "block",
//                     }}
//                   />
//                 </div>

//                 <Card.Body style={{ padding: "12px" }}>
//                   <div className="d-flex justify-content-between align-items-start mb-2">
//                     <h6 className="fw-bold mb-0">{s.name}</h6>

//                     <div className="d-flex gap-2">

//                       {/* EDIT BUTTON */}
//                       <Link to={`/editstudent/${s._id}`}>
//                         <Button variant="outline-primary" size="sm">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="14"
//                             height="14"
//                             fill="currentColor"
//                             className="bi bi-pencil"
//                             viewBox="0 0 16 16"
//                           >
//                             <path d="M12.146.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1 0 .708l-9.793 9.793a.5.5 0 0 1-.233.13l-4 1a.5.5 0 0 1-.607-.607l1-4a.5.5 0 0 1 .13-.232L12.146.146zM11.207 2L3 10.207V13h2.793L14 4.793 11.207 2z" />
//                           </svg>
//                         </Button>
//                       </Link>

//                       {/* DELETE BUTTON */}
//                       <Button
//                         variant="outline-danger"
//                         size="sm"
//                         onClick={() => handleDelete(s)}
//                         disabled={deletingId === s._id}
//                       >
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="14"
//                           height="14"
//                           fill="currentColor"
//                           className="bi bi-trash"
//                           viewBox="0 0 16 16"
//                         >
//                           <path d="M5.5 5.5A.5.5 0 0 1 6 5h4a.5.5 0 0 1 .5.5V6h1v8.5A1.5 1.5 0 0 1 10 16H6a1.5 1.5 0 0 1-1.5-1.5V6h1v-.5zM4.118 4 4 4.059V4.5A1.5 1.5 0 0 0 5.5 6h5A1.5 1.5 0 0 0 12 4.5v-.441L11.882 4H4.118zM2.5 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V3h-11V3z" />
//                         </svg>
//                       </Button>

//                     </div>
//                   </div>

//                   <p className="mb-1 small"><strong>Roll:</strong> {s.rollNumber}</p>
//                   <p className="mb-1 small"><strong>Admission:</strong> {s.admissionNo}</p>
//                   <p className="mb-1 small"><strong>Class:</strong> {s.className}</p>
//                   <p className="mb-1 small"><strong>Section:</strong> {s.section}</p>
//                 </Card.Body>
//               </Card>
//             </Col>
//           );
//         })}
//       </Row>
//     </div>
//   );
// }

// export default StudentList;







import React, { useEffect, useState } from "react";
import { getallstudentsApi, deletestudentAPI } from "../services/allApis";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const getStudents = async () => {
    try {
      const response = await getallstudentsApi();
      setStudents(response.data || []);
    } catch (error) {
      alert("Failed to load students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const handleDelete = async (student) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${student.name}"?`
    );
    if (!confirmDelete) return;

    const previous = [...students];
    setDeletingId(student._id);
    setStudents((prev) => prev.filter((s) => s._id !== student._id));

    try {
      await deletestudentAPI(student._id);
      alert(`${student.name} deleted successfully.`);
    } catch (err) {
      alert("Delete failed — check console.");
      setStudents(previous);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container mt-4" style={{ minHeight: "80vh" }}>
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="fw-bold mb-4">Student Details List</h2>
        <Link to={"/add-student"} className="btn btn-outline-success">
          Add student +
        </Link>
      </div>

      {loading && (
        <div className="d-flex justify-content-center mt-5">
          <Spinner animation="border" />
        </div>
      )}

      {!loading && students.length === 0 && (
        <h5 className="text-center text-muted mt-4">No students found.</h5>
      )}

      <Row className="g-4 mt-3">
        {students.map((s) => (
          <Col key={s._id} xs={12} sm={6} md={4} lg={3}>
            <Card className="shadow-sm border-0 rounded-4 h-100 p-3">

              {/* Header row: Name + buttons */}
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="fw-bold mb-0">{s.name}</h5>

                <div className="d-flex gap-2">

                  {/* EDIT */}
                  <Link to={`/editstudent/${s._id}`} title="Edit student">
                    <Button variant="outline-primary" size="sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                        className="bi bi-pencil" viewBox="0 0 16 16">
                        <path d="M12.146.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1 0 .708l-9.793 9.793a.5.5 0 0 1-.233.13l-4 1a.5.5 0 0 1-.607-.607l1-4a.5.5 0 0 1 .13-.232L12.146.146zM11.207 2L3 10.207V13h2.793L14 4.793 11.207 2z"/>
                      </svg>
                    </Button>
                  </Link>

                  {/* DELETE */}
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(s)}
                    disabled={deletingId === s._id}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                      className="bi bi-trash" viewBox="0 0 16 16">
                      <path d="M5.5 5.5A.5.5 0 0 1 6 5h4a.5.5 0 0 1 .5.5V6h1v8.5A1.5 1.5 0 0 1 10 16H6a1.5 1.5 0 0 1-1.5-1.5V6h1v-.5zM4.118 4 4 4.059V4.5A1.5 1.5 0 0 0 5.5 6h5A1.5 1.5 0 0 0 12 4.5v-.441L11.882 4H4.118zM2.5 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V3h-11V3z"/>
                    </svg>
                  </Button>

                </div>
              </div>

              {/* Student Details */}
              <p className="mb-1 small"><strong>Roll:</strong> {s.rollNumber}</p>
              <p className="mb-1 small"><strong>Admission:</strong> {s.admissionNo}</p>
              <p className="mb-1 small"><strong>Class:</strong> {s.className}</p>
              <p className="mb-1 small"><strong>Section:</strong> {s.section}</p>
              <p className="mb-1 small"><strong>Phone:</strong> {s.phone}</p>

              <p className="text-muted small mt-2">{s.address}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default StudentList;
