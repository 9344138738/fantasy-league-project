// import { useEffect, useState } from "react";
// import axios from "axios";

// const TournamentsList = () => {
//   const [tournaments, setTournaments] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8000/get-tournaments/")
//       .then((response) => {
//         setTournaments(response.data.tournaments);
//       })
//       .catch((error) => {
//         console.error("Error fetching tournaments:", error);
//       });
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 style={{ textAlign: "center" }}>Upcoming Tournaments</h1>
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
//         {tournaments.map((tournament) => {
//           const team1 = tournament.team1 || {}; // Ensure team1 exists
//           const team2 = tournament.team2 || {}; // Ensure team2 exists

//           return (
//             <div key={tournament._id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "10px", background: "#f9f9f9" }}>
//               <h2>{tournament.tournament_name}</h2>
//               <p><strong>League:</strong> {tournament.tournament_league}</p>
//               <p><strong>Venue:</strong> {tournament.venue}</p>
//               <p><strong>Start Date:</strong> {new Date(tournament.start_date).toLocaleString()}</p>
//               <p><strong>Prize Pool:</strong> ¥{tournament.prize_pool}</p>
//               <p><strong>Total Spots:</strong> {tournament.total_spots}</p>
//               <p><strong>Profit:</strong> {tournament.profit_percentage}%</p>

//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
//                 <div style={{ textAlign: "center" }}>
//                   {team1.logo ? (
//                     <img src={`data:image/png;base64,${team1.logo}`} alt={team1.name} style={{ width: "80px", height: "80px", borderRadius: "10px" }} />
//                   ) : (
//                     <p>No Image</p>
//                   )}
//                   <p>{team1.name || "Unknown Team"}</p>
//                 </div>
//                 <span style={{ fontSize: "20px", fontWeight: "bold" }}>VS</span>
//                 <div style={{ textAlign: "center" }}>
//                   {team2.logo ? (
//                     <img src={`data:image/png;base64,${team2.logo}`} alt={team2.name} style={{ width: "80px", height: "80px", borderRadius: "10px" }} />
//                   ) : (
//                     <p>No Image</p>
//                   )}
//                   <p>{team2.name || "Unknown Team"}</p>
//                 </div>
//               </div>

//               <button style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
//                 Enter Tournament
//               </button>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default TournamentsList;



import { useEffect, useState } from "react";
import axios from "axios";

const TournamentsList = () => {
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/get-tournaments/")
      .then((response) => {
        setTournaments(response.data.tournaments);
      })
      .catch((error) => {
        console.error("Error fetching tournaments:", error);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Upcoming Tournaments</h1>
      <div style={styles.scrollContainer}>
        <div style={styles.gridContainer}>
          {tournaments.map((tournament) => (
            <div key={tournament._id} style={styles.card}>
              <h2>{tournament.tournament_name}</h2>
              <p><strong>League:</strong> {tournament.tournament_league}</p>
              <p><strong>Venue:</strong> {tournament.venue}</p>
              <p><strong>Start Date:</strong> {new Date(tournament.start_date).toLocaleString()}</p>
              <p><strong>Prize Pool:</strong> ¥{tournament.prize_pool}</p>
              <p><strong>Total Spots:</strong> {tournament.total_spots}</p>
              <p><strong>Profit:</strong> {tournament.profit_percentage}%</p>

              <div style={styles.teamsContainer}>
                <div style={styles.team}>
                  <img
                    src={tournament.team1_logo ? `data:image/png;base64,${tournament.team1_logo}` : "/unknown_team.png"}
                    alt={tournament.team1_name || "Unknown Team"}
                    style={styles.teamLogo}
                  />
                  <p>{tournament.team1_name || "Unknown Team"}</p>
                </div>
                <span style={styles.vsText}>VS</span>
                <div style={styles.team}>
                  <img
                    src={tournament.team2_logo ? `data:image/png;base64,${tournament.team2_logo}` : "/unknown_team.png"}
                    alt={tournament.team2_name || "Unknown Team"}
                    style={styles.teamLogo}
                  />
                  <p>{tournament.team2_name || "Unknown Team"}</p>
                </div>
              </div>

              <button style={styles.enterButton}>Enter Tournament</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Styles
const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  scrollContainer: {
    overflowY: "auto",
    maxHeight: "80vh", // Makes the page scrollable
    padding: "10px",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    background: "#fff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s",
    cursor: "pointer",
    textAlign: "center",
  },
  cardHover: {
    transform: "scale(1.02)",
  },
  teamsContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "10px",
  },
  team: {
    textAlign: "center",
  },
  teamLogo: {
width: "80px",                                                                                    
    height: "80px",
    borderRadius: "10px",
  },
  vsText: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  enterButton: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default TournamentsList;
