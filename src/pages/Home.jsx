import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1>Placement Management System</h1>

      <div style={styles.buttons}>
        <Link to="/add" style={styles.btn}>Add Placement</Link>
        <Link to="/list" style={styles.btn}>View All Placements</Link>
        <Link to="/login" style={styles.btn}>Login</Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  buttons: {
    marginTop: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    alignItems: "center",
  },
  btn: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
    fontSize: "18px",
    width: "200px",
    textAlign: "center",
  },
};
