import { useState } from "react";
import { addPlacement } from "../services/placementService";

export default function AddPlacement() {
  const [form, setForm] = useState({
    placementId: "",
    companyName: "",
    role: "",
    packageOffered: "",
    qualification: "",
    dateOfDrive: "",
    location: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addPlacement(form);
      alert("Placement added successfully!");
    } catch (error) {
      alert("Error adding placement");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add New Placement</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {Object.keys(form).map((field) => (
          <input
            key={field}
            type={field === "dateOfDrive" ? "date" : "text"}
            name={field}
            placeholder={field}
            onChange={handleChange}
            style={styles.input}
          />
        ))}

        <button style={styles.btn}>Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "40px" },
  form: { display: "flex", flexDirection: "column", gap: "10px", width: "300px", margin: "auto" },
  input: { padding: "10px", borderRadius: "5px", border: "1px solid gray" },
  btn: { padding: "10px", background: "green", color: "white", borderRadius: "5px" }
};
