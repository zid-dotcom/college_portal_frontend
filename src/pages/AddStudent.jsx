



import React, { useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { addstudentApi } from "../services/allApis";
import { useNavigate } from "react-router-dom";

function Addstudent() {
    const nav=useNavigate()
  const [inp, setinp] = useState({
    name: "",
    rollNumber: "",
    admissionNo: "",
    className: "",    // <- changed from `class` to `className`
    section: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    image:"",
  });

  const handlesubmit = async () => {
    // Destructure with safe names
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

    // Simple client-side validation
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
      alert("Enter valid inputs (all fields are required)");
      return;
    }

    try {
      console.log("Submitting payload:", inp);

      const response = await addstudentApi(inp); // expects JSON payload
      console.log("API response:", response?.data ?? response);
      alert("Student added successfully!");
      nav('/students')

      // reset form
      setinp({
        name: "",
        rollNumber: "",
        admissionNo: "",
        className: "",
        section: "",
        email: "",
        phone: "",
        dob: "",
        address: "",
      });
    } catch (error) {
      console.error("Axios error (full):", error);

      if (error.response) {
        // Server returned a response (likely contains the 400 reason)
        console.error("Status:", error.response.status);
        console.error("Response data:", error.response.data);
        const serverMsg =
          error.response.data?.message ||
          error.response.data ||
          "Bad Request (400)";
        alert("Server rejected request: " + JSON.stringify(serverMsg));
      } else if (error.request) {
        console.error("No response received:", error.request);
        alert("No response from server — check backend or network.");
      } else {
        console.error("Error creating request:", error.message);
        alert("Error: " + error.message);
      }
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center mt-3"
      style={{ minHeight: "85vh" }}
    >
      <div
        className="row shadow-lg border rounded-4 p-4 w-100"
        style={{ maxWidth: "850px" }}
      >
        {/* Left Sidebar Image */}
        <div className="col-md-5 d-flex align-items-center justify-content-center mb-4 mb-md-0">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBVrHqZpGiffg656mr7UZ7LMYuVuzBohvgjw&s"
            alt="Student Illustration"
            className="img-fluid rounded"
          />
        </div>

        {/* Form Section */}
        <div className="col-md-7">
          <h3 className="fw-bold mb-4 text-center">Add New Student</h3>

          <FloatingLabel label="Full Name" className="mb-3">
            <Form.Control
              value={inp.name}
              onChange={(e) => setinp({ ...inp, name: e.target.value })}
              type="text"
              placeholder="Enter full name"
            />
          </FloatingLabel>

          <FloatingLabel label="Roll Number" className="mb-3">
            <Form.Control
              value={inp.rollNumber}
              onChange={(e) => setinp({ ...inp, rollNumber: e.target.value })}
              type="text"
              placeholder="Roll Number"
            />
          </FloatingLabel>

          <FloatingLabel label="Admission Number" className="mb-3">
            <Form.Control
              value={inp.admissionNo}
              onChange={(e) => setinp({ ...inp, admissionNo: e.target.value })}
              type="text"
              placeholder="Admission Number"
            />
          </FloatingLabel>

          <FloatingLabel label="Class / Year" className="mb-3">
            <Form.Control
              value={inp.className}
              onChange={(e) => setinp({ ...inp, className: e.target.value })} // <- fixed key
              type="text"
              placeholder="10-A or B.Tech-3"
            />
          </FloatingLabel>

          <FloatingLabel label="Section" className="mb-3">
            <Form.Control
              value={inp.section}
              onChange={(e) => setinp({ ...inp, section: e.target.value })}
              type="text"
              placeholder="A / B / C"
            />
          </FloatingLabel>

          <FloatingLabel label="Email Address" className="mb-3">
            <Form.Control
              value={inp.email}
              onChange={(e) => setinp({ ...inp, email: e.target.value })}
              type="email"
              placeholder="name@example.com"
            />
          </FloatingLabel>

          <FloatingLabel label="Phone Number" className="mb-3">
            <Form.Control
              value={inp.phone}
              onChange={(e) => setinp({ ...inp, phone: e.target.value })}
              type="text"
              placeholder="Phone Number"
            />
          </FloatingLabel>

          <FloatingLabel label="Date of Birth" className="mb-3">
            <Form.Control
              value={inp.dob}
              onChange={(e) => setinp({ ...inp, dob: e.target.value })}
              type="date"
            />
          </FloatingLabel>

          <FloatingLabel label="Address" className="mb-3">
            <Form.Control
              value={inp.address}
              onChange={(e) => setinp({ ...inp, address: e.target.value })}
              as="textarea"
              style={{ height: "90px" }}
              placeholder="Address"
            />
          </FloatingLabel>

          
          <div className="d-grid mt-3">
            <Button onClick={handlesubmit} variant="danger" size="lg">
              Add Student
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Addstudent;



