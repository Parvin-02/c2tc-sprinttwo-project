import { useEffect, useState } from "react";
import { getAllPlacements, deletePlacement } from "../services/placementService";
import { useNavigate } from "react-router-dom";


export default function ViewPlacements() {
  const [placements, setPlacements] = useState([]);

  const loadData = () => {
    getAllPlacements()
      .then((response) => {
        setPlacements(response.data);
      })
      .catch((err) => console.error("Error loading placements:", err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this record?")) {
      deletePlacement(id).then(() => loadData());
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Placement Records</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Role</th>
            <th>Package</th>
            <th>Qualification</th>
            <th>Date of Drive</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {placements.map((p) => (
            <tr key={p.placementId}>
              <td>{p.placementId}</td>
              <td>{p.companyName}</td>
              <td>{p.role}</td>
              <td>{p.packageOffered} LPA</td>
              <td>{p.qualification}</td>
              <td>{p.dateOfDrive}</td>
              <td>{p.location}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.placementId)}>
                  Delete
                </button>
                <button onClick={() => navigate(`/edit/${item.placementId}`)}>
                  Edit
                </button>

              </td>
            </tr>
          ))}
          {placements.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">
                No Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


