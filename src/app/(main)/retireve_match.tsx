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
//         {tournaments.map((tournament) => (
//           <div key={tournament._id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "10px", background: "#f9f9f9" }}>
//             <h2>{tournament.tournament_name}</h2>
//             <p><strong>League:</strong> {tournament.tournament_league}</p>
//             <p><strong>Venue:</strong> {tournament.venue}</p>
//             <p><strong>Start Date:</strong> {new Date(tournament.start_date).toLocaleString()}</p>
//             <p><strong>Prize Pool:</strong> ¥{tournament.prize_pool}</p>
//             <p><strong>Total Spots:</strong> {tournament.total_spots}</p>
//             <p><strong>Profit %:</strong> {tournament.profit_percentage}%</p>

//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
//               <div style={{ textAlign: "center" }}>
//                 <img src={`data:image/png;base64,${tournament.team1.logo}`} alt={tournament.team1.name} style={{ width: "80px", height: "80px", borderRadius: "10px" }} />
//                 <p>{tournament.team1.name}</p>
//               </div>
//               <span style={{ fontSize: "20px", fontWeight: "bold" }}>VS</span>
//               <div style={{ textAlign: "center" }}>
//                 <img src={`data:image/png;base64,${tournament.team2.logo}`} alt={tournament.team2.name} style={{ width: "80px", height: "80px", borderRadius: "10px" }} />
//                 <p>{tournament.team2.name}</p>
//               </div>
//             </div>

//             <button style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
//               Enter Tournament
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TournamentsList;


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
//               <p><strong>Profit %:</strong> {tournament.profit_percentage}%</p>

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






import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, Image, TouchableOpacity } from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

const API_URL = "";

const AdminTournamentDashboard = () => {
  const [tournamentName, setTournamentName] = useState("");
  const [tournamentLeague, setTournamentLeague] = useState("");
  const [venue, setVenue] = useState("");
  const [startDate, setStartDate] = useState("");
  const [prizePool, setPrizePool] = useState("");
  const [totalSpots, setTotalSpots] = useState("");
  const [profitPercentage, setProfitPercentage] = useState("");
  const [team1Name, setTeam1Name] = useState("");
  const [team1Logo, setTeam1Logo] = useState(null);
  const [team2Name, setTeam2Name] = useState("");
  const [team2Logo, setTeam2Logo] = useState(null);
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    try {
      const response = await axios.get(`${API_URL}/get-tournaments/`);
      setTournaments(response.data.tournaments);
    } catch (error) {
      console.error("Error fetching tournaments:", error);
    }
  };

  const pickImage = async (setImage) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
    });
    if (!result.canceled) {
      setImage(result.assets[0].base64);
    }
  };

  const createTournament = async () => {
    try {
      const formData = new FormData();
      formData.append("tournament_name", tournamentName);
      formData.append("tournament_league", tournamentLeague);
      formData.append("venue", venue);
      formData.append("start_date", startDate);
      formData.append("prize_pool", prizePool);
      formData.append("total_spots", totalSpots);
      formData.append("profit_percentage", profitPercentage);
      formData.append("team1_name", team1Name);
      formData.append("team1_logo", team1Logo);
      formData.append("team2_name", team2Name);
      formData.append("team2_logo", team2Logo);
      
      await axios.post(`${API_URL}/create-tournament/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Tournament created successfully!");
      fetchTournaments();
    } catch (error) {
      console.error("Error creating tournament:", error);
    }
  };

  const publishTournament = async (id) => {
    try {
      await axios.put(`${API_URL}/publish-tournament/${id}`);
      alert("Tournament published successfully!");
      fetchTournaments();
    } catch (error) {
      console.error("Error publishing tournament:", error);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Create Tournament</Text>
      <TextInput placeholder="Tournament Name" onChangeText={setTournamentName} />
      <TextInput placeholder="League" onChangeText={setTournamentLeague} />
      <TextInput placeholder="Venue" onChangeText={setVenue} />
      <TextInput placeholder="Start Date" onChangeText={setStartDate} />
      <TextInput placeholder="Prize Pool" keyboardType="numeric" onChangeText={setPrizePool} />
      <TextInput placeholder="Total Spots" keyboardType="numeric" onChangeText={setTotalSpots} />
      <TextInput placeholder="Profit Percentage" keyboardType="numeric" onChangeText={setProfitPercentage} />
      <TextInput placeholder="Team 1 Name" onChangeText={setTeam1Name} />
      <Button title="Pick Team 1 Logo" onPress={() => pickImage(setTeam1Logo)} />
      <TextInput placeholder="Team 2 Name" onChangeText={setTeam2Name} />
      <Button title="Pick Team 2 Logo" onPress={() => pickImage(setTeam2Logo)} />
      <Button title="Create Tournament" onPress={createTournament} />
      
      <Text>Unpublished Tournaments</Text>
      <FlatList
        data={tournaments.filter(t => !t.published)}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.tournament_name}</Text>
            <Image source={{ uri: `data:image/png;base64,${item.team1.logo}` }} style={{ width: 50, height: 50 }} />
            <Text>VS</Text>
            <Image source={{ uri: `data:image/png;base64,${item.team2.logo}` }} style={{ width: 50, height: 50 }} />
            <Button title="Publish" onPress={() => publishTournament(item._id)} />
          </View>
        )}
      />

      <Text>Approved Tournaments</Text>
      <FlatList
        data={tournaments.filter(t => t.published)}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.tournament_name} (Published)</Text>
          </View>
        )}
      />
    </View>
  );
};

export default AdminTournamentDashboard;
