import { useEffect } from "react";
import { getAllPlacements } from "../services/placementService";

export default function TestConnection() {

  useEffect(() => {
    getAllPlacements()
      .then(res => console.log("Backend Connected ✔️", res.data))
      .catch(err => console.log("Connection Failed ❌", err));
  }, []);

  return <h1>Check console for backend connection</h1>;
}
