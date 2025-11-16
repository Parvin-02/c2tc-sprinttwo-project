import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPlacementById, updatePlacement } from "../services/placementService";

export default function EditPlacement() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    role: "",
    packageOffered: "",
    qualification: "",
    dateOfDrive: "",
    location: "",
  });

  useEffect(() => {
    getPlacementById(id)
      .then((res) => setForm(res.data))
      .catch((err) => console.error("Error loading placement", err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updatePlacement(id, form)
      .then(() => {
        alert("Placement updated successfully!");
        navigate("/placements");
      })
      .catch((err) => console.error("Update error", err));
  };

  return (
    <div className="container">
      <h2>Edit Placement</h2>

      <form onSubmit={handleSubmit} className="form-container">
        <label>Company Name:</label>
        <input
          type="text"
          name="companyName"
          value={form.companyName}
          onChange={handleChange}
          required
        />

        <label>Role:</label>
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        />

        <label>Package Offered:</label>
        <input
          type="number"
          name="packageOffered"
          value={form.packageOffered}
          onChange={handleChange}
        />

        <label>Qualification:</label>
        <input
          type="text"
          name="qualification"
          value={form.qualification}
          onChange={handleChange}
        />

        <label>Date of Drive:</label>
        <input
          type="date"
          name="dateOfDrive"
          value={form.dateOfDrive}
          onChange={handleChange}
        />

        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

