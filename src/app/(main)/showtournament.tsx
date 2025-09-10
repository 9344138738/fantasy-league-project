import { useEffect, useState } from "react";
import axios from "axios";

const AdminTournaments = ({ onEdit }) => {
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/admin/get-tournaments/")
      .then((response) => setTournaments(response.data.tournaments))
      .catch((error) => console.error("Error fetching tournaments:", error));
  }, []);

  const publishTournament = async (id) => {
    await axios.put(`http://localhost:8000/admin/publish-tournament/${id}`);
    alert("Tournament published successfully!");
    window.location.reload();  // Refresh page
  };

  return (
    <div style={{ padding: "20px", overflowY: "auto", height: "90vh" }}>
      <h1>Admin - Tournament Management</h1>
      {tournaments.map((tournament) => (
        <div key={tournament._id} style={{ display: "flex", justifyContent: "space-between", padding: "10px", border: "1px solid #ddd", borderRadius: "5px", marginBottom: "10px" }}>
          <span onClick={() => onEdit(tournament)} style={{ cursor: "pointer", textDecoration: "underline" }}>
            {tournament.tournament_name}
          </span>
          <button onClick={() => publishTournament(tournament._id)} disabled={tournament.published}>
            {tournament.published ? "Published" : "Publish"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminTournaments;
