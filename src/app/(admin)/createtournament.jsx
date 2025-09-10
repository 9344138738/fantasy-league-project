// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";

// const AdminTournamentCreation = () => {
//   const [date, setDate] = useState(null);
//   const [time, setTime] = useState(null);
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [showTimePicker, setShowTimePicker] = useState(false);

//   return (
//     <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#f8f8f8" }}>
//       {/* Header */}
//       <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 20 }}>
//         <TouchableOpacity>
//           <Text style={{ fontSize: 20, fontWeight: "bold" }}>☰</Text>
//         </TouchableOpacity>
//         <Text style={{ fontSize: 24, fontWeight: "bold" }}>Fantasy League</Text>
//       </View>

//       {/* Main Container */}
//       <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5 }}>
//         <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Add Tournament</Text>
//         <View style={{ height: 1, backgroundColor: "#ddd", marginBottom: 15 }} />

//         {/* Tournament League & Venue in Same Row */}
//         <View style={styles.row}>
//           <InputField label="Tournament League:" style={{ flex: 1, marginRight: 10 }} />
//           <InputField label="Venue:" style={{ flex: 1 }} />
//         </View>

//         {/* Start Date and Time - Separate Fields */}
//         <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 5 }}>Start Date and Time:</Text>
//         <View style={styles.row}>
//           <TouchableOpacity onPress={() => setShowDatePicker(true)} style={[styles.inputField, { flex: 1, marginRight: 10 }]}>
//             <Text>{date ? date.toLocaleDateString() : "Select Date"}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => setShowTimePicker(true)} style={[styles.inputField, { flex: 1 }]}>
//             <Text>{time ? time.toLocaleTimeString() : "Select Time"}</Text>
//           </TouchableOpacity>
//         </View>

//         {showDatePicker && (
//           <DateTimePicker
//             value={date || new Date()}
//             mode="date"
//             display="default"
//             onChange={(event, selectedDate) => {
//               setShowDatePicker(false);
//               if (selectedDate) setDate(selectedDate);
//             }}
//           />
//         )}

//         {showTimePicker && (
//           <DateTimePicker
//             value={time || new Date()}
//             mode="time"
//             display="default"
//             onChange={(event, selectedTime) => {
//               setShowTimePicker(false);
//               if (selectedTime) setTime(selectedTime);
//             }}
//           />
//         )}

//         {/* Prize Pool Amount & Profit Percentage in Same Row */}
//         <View style={styles.row}>
//           <InputField label="Prize Pool Amount:" style={{ flex: 1, marginRight: 10 }} />
//           <InputField label="Profit Percentage:" style={{ flex: 1 }} />
//         </View>

//         <InputField label="Total Spots:" />

//         {/* Teams Section */}
//         <TeamInput teamName="Team 1" />
//         <TeamInput teamName="Team 2" />

//         {/* Buttons */}
//         <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
//           <TouchableOpacity style={styles.button}>
//             <Text style={styles.buttonText}>Create Tournament</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.button, { backgroundColor: "#ddd" }]}>
//             <Text style={{ color: "black" }}>Cancel</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ScrollView>
//   );
// };

// const InputField = ({ label, style }) => (
//   <View style={[{ marginBottom: 15 }, style]}>
//     <Text style={{ fontSize: 16, fontWeight: "500" }}>{label}</Text>
//     <TextInput style={styles.inputField} />
//   </View>
// );

// const TeamInput = ({ teamName }) => (
//   <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 }}>
//     <View style={{ flex: 1, marginRight: 10 }}>
//       <Text style={{ fontSize: 16, fontWeight: "500" }}>{teamName}:</Text>
//       <TextInput style={styles.inputField} />
//     </View>
//     <View>
//       <Text style={{ fontSize: 16, fontWeight: "500" }}>{teamName} Logo:</Text>
//       <TouchableOpacity style={styles.imageUpload}>
//         <Text>Upload</Text>
//       </TouchableOpacity>
//     </View>
//   </View>
// );

// const styles = {
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 15,
//   },
//   inputField: {
//     height: 40,
//     borderColor: "#ccc",
//     borderWidth: 1,
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     backgroundColor: "white",
//     marginTop: 5,
//   },
//   button: {
//     backgroundColor: "#007BFF",
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//     marginHorizontal: 10,
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 16,
//   },
//   imageUpload: {
//     height: 40,
//     width: 80,
//     borderColor: "#ccc",
//     borderWidth: 1,
//     borderRadius: 5,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "white",
//     marginTop: 5,
//   },
// };

// export default AdminTournamentCreation;





// import { useState } from "react";
// import axios from "axios";

// const TournamentForm = () => {
//   const [formData, setFormData] = useState({
//     tournament_name: "",
//     tournament_league: "",
//     venue: "",
//     start_date: "",
//     prize_pool: "",
//     total_spots: "",
//     profit_percentage: "",
//     team1_name: "",
//     team2_name: "",
//   });

//   const [team1Logo, setTeam1Logo] = useState(null);
//   const [team2Logo, setTeam2Logo] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e, team) => {
//     if (team === 1) setTeam1Logo(e.target.files[0]);
//     if (team === 2) setTeam2Logo(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     Object.entries(formData).forEach(([key, value]) => data.append(key, value));
//     data.append("team1_logo", team1Logo);
//     data.append("team2_logo", team2Logo);

//     try {
//       const response = await axios.post("http://localhost:8000/create-tournament/", data, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       alert(response.data.message);
//     } catch (error) {
//       console.error("Error:", error.response?.data || error);
//     }
//   };

//   return (
//     <div style={{ display: "flex", height: "100vh", background: "#318CE7" }}>
//       {/* Sidebar */}
//       {/* <div style={{ width: "250px", background: "#333", color: "#fff", padding: "20px" }}>
//         <h2>Sidebar</h2>
//       </div> */}

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
//         <h1 style={{ textAlign: "center" }}>Fantasy League</h1>

//         <div style={{ width: "80%", margin: "auto", background: "#318CE7", padding: "20px", borderRadius: "10px" }}>
//           <h2>Add Tournament</h2>
//           <hr />

//           <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//             <label>Tournament Name:</label>
//             <input type="text" name="tournament_name" onChange={handleChange} required />

//             <div style={{ display: "flex", gap: "10px" }}>
//               <div style={{ flex: 1 }}>
//                 <label>Tournament League:</label>
//                 <input type="text" name="tournament_league" onChange={handleChange} required />
//               </div>
//               <div style={{ flex: 1 }}>
//                 <label>Venue:</label>
//                 <input type="text" name="venue" onChange={handleChange} required />
//               </div>
//             </div>

//             <label>Start Date & Time:</label>
//             <input type="datetime-local" name="start_date" onChange={handleChange} required />

//             <div style={{ display: "flex", gap: "10px" }}>
//               <div style={{ flex: 1 }}>
//                 <label>Prize Pool Amount:</label>
//                 <input type="number" name="prize_pool" onChange={handleChange} required />
//               </div>
//               <div style={{ flex: 1 }}>
//                 <label>Total Spots:</label>
//                 <input type="number" name="total_spots" onChange={handleChange} required />
//               </div>
//             </div>

//             <label>Profit Percentage:</label>
//             <input type="number" name="profit_percentage" onChange={handleChange} required />

//             <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//               <div style={{ flex: 1 }}>
//                 <label>Team 1 Name:</label>
//                 <input type="text" name="team1_name" onChange={handleChange} required />
//               </div>
//               <div>
//                 <label>Team 1 Logo:</label>
//                 <input type="file" onChange={(e) => handleFileChange(e, 1)} required />
//               </div>
//             </div>

//             <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//               <div style={{ flex: 1 }}>
//                 <label>Team 2 Name:</label>
//                 <input type="text" name="team2_name" onChange={handleChange} required />
//               </div>
//               <div>
//                 <label>Team 2 Logo:</label>
//                 <input type="file" onChange={(e) => handleFileChange(e, 2)} required />
//               </div>
//             </div>

//             <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "10px" }}>
//               <button type="submit">Create Tournament</button>
//               <button type="reset">Cancel</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TournamentForm;





// import { useState } from "react";
// import axios from "axios";

// const leagues = ["Pacific", "Central", "Custom (Manually Enter)"];
// const venues = [
//   "Belluna Dome", "Es Con Field Hokkaido", "Hanshin Koshien Stadium",
//   "Kobe Sports Park Baseball Stadium", "Kyocera Dome Osaka",
//   "Mazda Zoom-Zoom Stadium Hiroshima", "Meiji Jingu Stadium",
//   "Mizuho PayPay Dome Fukuoka", "Rakuten Seimei Park Miyagi",
//   "Tokyo Dome", "Vantelin Dome Nagoya", "Yokohama Stadium",
//   "Zozo Marine Stadium", "Custom (Manually Enter)"
// ];
// const teams = [
//   "Chunichi Dragons", "Hanshin Tigers", "Hiroshima Toyo Carp",
//   "Tokyo Yakult Swallows", "Yokohama DeNA BayStars", "Yomiuri Giants",
//   "Chiba Lotte Marines", "Fukuoka SoftBank Hawks", "Hokkaido Nippon-Ham Fighters",
//   "Orix Buffaloes", "Saitama Seibu Lions", "Tohoku Rakuten Golden Eagles",
//   "Custom (Manually Enter)"
// ];

// const TournamentForm = () => {
//   const [formData, setFormData] = useState({
//     tournament_name: "",
//     tournament_league: "",
//     custom_league: "",
//     venue: "",
//     custom_venue: "",
//     start_date: "",
//     prize_pool: "",
//     total_spots: "",
//     profit_percentage: "",
//     team1_name: "",
//     custom_team1: "",
//     team2_name: "",
//     custom_team2: "",
//   });

//   const [team1Logo, setTeam1Logo] = useState(null);
//   const [team2Logo, setTeam2Logo] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e, team) => {
//     if (team === 1) setTeam1Logo(e.target.files[0]);
//     if (team === 2) setTeam2Logo(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();

//     const leagueValue = formData.tournament_league === "Custom (Manually Enter)"
//       ? formData.custom_league
//       : formData.tournament_league;

//     const venueValue = formData.venue === "Custom (Manually Enter)"
//       ? formData.custom_venue
//       : formData.venue;

//     const team1Value = formData.team1_name === "Custom (Manually Enter)"
//       ? formData.custom_team1
//       : formData.team1_name;

//     const team2Value = formData.team2_name === "Custom (Manually Enter)"
//       ? formData.custom_team2
//       : formData.team2_name;

//     Object.entries({
//       ...formData,
//       tournament_league: leagueValue,
//       venue: venueValue,
//       team1_name: team1Value,
//       team2_name: team2Value
//     }).forEach(([key, value]) => data.append(key, value));

//     data.append("team1_logo", team1Logo);
//     data.append("team2_logo", team2Logo);

//     try {
//       const response = await axios.post("http://localhost:8000/create-tournament/", data, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       alert(response.data.message);
//     } catch (error) {
//       console.error("Error:", error.response?.data || error);
//     }
//   };

//   return (
//     <div style={{ display: "flex", height: "100vh", background: "#318CE7" }}>
//       <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
//         <h1 style={{ textAlign: "center" }}>Fantasy League</h1>

//         <div style={{ width: "80%", margin: "auto", background: "#318CE7", padding: "20px", borderRadius: "10px" }}>
//           <h2>Add Tournament</h2>
//           <hr />

//           <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//             <label>Tournament Name:</label>
//             <input type="text" name="tournament_name" onChange={handleChange} required />

//             {/* Tournament League Dropdown */}
//             <label>Tournament League:</label>
//             <select name="tournament_league" onChange={handleChange} required>
//               <option value="">Select League</option>
//               {leagues.map((league) => (
//                 <option key={league} value={league}>{league}</option>
//               ))}
//             </select>
//             {formData.tournament_league === "Custom (Manually Enter)" && (
//               <input type="text" name="custom_league" placeholder="Enter League Name" onChange={handleChange} required />
//             )}

//             {/* Venue Dropdown */}
//             <label>Venue:</label>
//             <select name="venue" onChange={handleChange} required>
//               <option value="">Select Venue</option>
//               {venues.map((venue) => (
//                 <option key={venue} value={venue}>{venue}</option>
//               ))}
//             </select>
//             {formData.venue === "Custom (Manually Enter)" && (
//               <input type="text" name="custom_venue" placeholder="Enter Venue Name" onChange={handleChange} required />
//             )}

//             <label>Start Date & Time:</label>
//             <input type="datetime-local" name="start_date" onChange={handleChange} required />

//             <label>Prize Pool Amount:</label>
//             <input type="number" name="prize_pool" onChange={handleChange} required />

//             <label>Total Spots:</label>
//             <input type="number" name="total_spots" onChange={handleChange} required />

//             <label>Profit Percentage:</label>
//             <input type="number" name="profit_percentage" onChange={handleChange} required />

//             {/* Team 1 Dropdown */}
//             <label>Team 1 Name:</label>
//             <select name="team1_name" onChange={handleChange} required>
//               <option value="">Select Team</option>
//               {teams.map((team) => (
//                 <option key={team} value={team}>{team}</option>
//               ))}
//             </select>
//             {formData.team1_name === "Custom (Manually Enter)" && (
//               <input type="text" name="custom_team1" placeholder="Enter Team Name" onChange={handleChange} required />
//             )}

//             <label>Team 1 Logo:</label>
//             <input type="file" onChange={(e) => handleFileChange(e, 1)} required />

//             {/* Team 2 Dropdown */}
//             <label>Team 2 Name:</label>
//             <select name="team2_name" onChange={handleChange} required>
//               <option value="">Select Team</option>
//               {teams.map((team) => (
//                 <option key={team} value={team}>{team}</option>
//               ))}
//             </select>
//             {formData.team2_name === "Custom (Manually Enter)" && (
//               <input type="text" name="custom_team2" placeholder="Enter Team Name" onChange={handleChange} required />
//             )}

//             <label>Team 2 Logo:</label>
//             <input type="file" onChange={(e) => handleFileChange(e, 2)} required />

//             <button type="submit">Create Tournament</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TournamentForm;






import { useState, useEffect } from "react";
import axios from "axios";

const TournamentForm = () => {
  const [activeTab, setActiveTab] = useState("tournament"); // "tournament" or "contest"
  const [tournaments, setTournaments] = useState([]);
  const [contestData, setContestData] = useState({
    tournament_id: "",
    contest_name: "",
    prize_pool: "",
    entry_price: "",
    total_spots: "",
    entries: ""
  });

  const [formData, setFormData] = useState({
    tournament_name: "",
    tournament_league: "",
    custom_league: "",
    venue: "",
    custom_venue: "",
    start_date: "",
    prize_pool: "",
    total_spots: "",
    profit_percentage: "",
    team1_name: "",
    custom_team1: "",
    team2_name: "",
    custom_team2: "",
  });

  const [team1Logo, setTeam1Logo] = useState(null);
  const [team2Logo, setTeam2Logo] = useState(null);

  const leagues = ["Pacific", "Central", "Custom (Manually Enter)"];
  const venues = [
    "Belluna Dome", "Es Con Field Hokkaido", "Hanshin Koshien Stadium",
    "Kobe Sports Park Baseball Stadium", "Kyocera Dome Osaka",
    "Mazda Zoom-Zoom Stadium Hiroshima", "Meiji Jingu Stadium",
    "Mizuho PayPay Dome Fukuoka", "Rakuten Seimei Park Miyagi",
    "Tokyo Dome", "Vantelin Dome Nagoya", "Yokohama Stadium",
    "Zozo Marine Stadium", "Custom (Manually Enter)" ];
  const teams = [
    "Chunichi Dragons", "Hanshin Tigers", "Hiroshima Toyo Carp",
    "Tokyo Yakult Swallows", "Yokohama DeNA BayStars", "Yomiuri Giants",
    "Chiba Lotte Marines", "Fukuokl,a SoftBank Hawks", "Hokkaido Nippon-Ham Fighters",
    "Orix Buffaloes", "Saitama Seibu Lions", "Tohoku Rakuten Golden Eagles",
    "Custom (Manually Enter)"
  ];

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    try {
      const response = await axios.get("http://localhost:8000/get-tournaments/");
      setTournaments(response.data.tournaments);
    } catch (error) {XMLHttpRequest
      console.error("Error fetching tournaments:", error);
    }
  };

  const handleContestChange = (e) => {
    setContestData({ ...contestData, [e.target.name]: e.target.value });
  };

  const handleContestSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
  
    Object.entries(contestData).forEach(([key, value]) => {
      data.append(key, value);
    });
  
    try {
      const response = await axios.post("http://localhost:8000/create-contest/", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(response.data.message);
      setContestData({
        tournament_id: "",
        contest_name: "",
        prize_pool: "",
        entry_price: "",
        total_spots: "",
        entries: "",
      });
    } catch (error) {
      console.error("Error creating contest:", error.response?.data || error);
    }
  };
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e, team) => {
    if (team === 1) setTeam1Logo(e.target.files[0]);
    if (team === 2) setTeam2Logo(e.target.files[0]);
  };

  const handleTournamentSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    const leagueValue = formData.tournament_league === "Custom (Manually Enter)"
      ? formData.custom_league
      : formData.tournament_league;

    const venueValue = formData.venue === "Custom (Manually Enter)"
      ? formData.custom_venue
      : formData.venue;

    const team1Value = formData.team1_name === "Custom (Manually Enter)"
      ? formData.custom_team1
      : formData.team1_name;

    const team2Value = formData.team2_name === "Custom (Manually Enter)"
      ? formData.custom_team2
      : formData.team2_name;

    Object.entries({
      ...formData,
      tournament_league: leagueValue,
      venue: venueValue,
      team1_name: team1Value,
      team2_name: team2Value
    }).forEach(([key, value]) => data.append(key, value));

    data.append("team1_logo", team1Logo);
    data.append("team2_logo", team2Logo);

    try {
      const response = await axios.post("http://localhost:8000/create-tournament/", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(response.data.message);
    } catch (error) {
      console.error("Error creating tournament:", error.response?.data || error);
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#318CE7" }}>
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        <h1 style={{ textAlign: "center" }}>Fantasy League</h1>

        {/* Tab Navigation */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <button onClick={() => setActiveTab("tournament")} style={{ padding: "10px", marginRight: "10px", background: activeTab === "tournament" ? "#000" : "#555", color: "#fff" }}>
            Tournament Creation
          </button>
          <button onClick={() => setActiveTab("contest")} style={{ padding: "10px", background: activeTab === "contest" ? "#000" : "#555", color: "#fff" }}>
            Contest Creation
          </button>
        </div>

        {activeTab === "tournament" ? (
          // Tournament Creation Form
          <div>
            <h2>Add Match</h2>
            <hr />
            <form onSubmit={handleTournamentSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <label>Match Name:</label>
              <input type="text" name="tournament_name" onChange={handleChange} required />

              {/* Tournament League Dropdown */}
              <label>League:</label>
              <select name="tournament_league" onChange={handleChange} required>
                <option value="">Select League</option>
                {leagues.map((league) => (
                  <option key={league} value={league}>{league}</option>
                ))}
              </select>
              {formData.tournament_league === "Custom (Manually Enter)" && (
                <input type="text" name="custom_league" placeholder="Enter League Name" onChange={handleChange} required />
              )}

              {/* Venue Dropdown */}
              <label>Venue:</label>
              <select name="venue" onChange={handleChange} required>
                <option value="">Select Venue</option>
                {venues.map((venue) => (
                  <option key={venue} value={venue}>{venue}</option>
                ))}
              </select>
              {formData.venue === "Custom (Manually Enter)" && (
                <input type="text" name="custom_venue" placeholder="Enter Venue Name" onChange={handleChange} required />
              )}

              <label>Start Date & Time:</label>
              <input type="datetime-local" name="start_date" onChange={handleChange} required />

              <label>Prize Pool Amount:</label>
              <input type="number" name="prize_pool" onChange={handleChange} required />

              <label>Total Spots:</label>
              <input type="number" name="total_spots" onChange={handleChange} required />

              <label>Profit Percentage:</label>
              <input type="number" name="profit_percentage" onChange={handleChange} required />

              {/* Team 1 Dropdown */}
              <label>Team 1 Name:</label>
              <select name="team1_name" onChange={handleChange} required>
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
              {formData.team1_name === "Custom (Manually Enter)" && (
                <input type="text" name="custom_team1" placeholder="Enter Team Name" onChange={handleChange} required />
              )}

              <label>Team 1 Logo:</label>
              <input type="file" onChange={(e) => handleFileChange(e, 1)} required />

              {/* Team 2 Dropdown */}
              <label>Team 2 Name:</label>
              <select name="team2_name" onChange={handleChange} required>
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
              {formData.team2_name === "Custom (Manually Enter)" && (
                <input type="text" name="custom_team2" placeholder="Enter Team Name" onChange={handleChange} required />
              )}

              <label>Team 2 Logo:</label>
              <input type="file" onChange={(e) => handleFileChange(e, 2)} required />

              <button type="submit">Create Match</button>
            </form>
          </div>
        ) : (
          // Contest Creation Form
          // <div>
          //   <h2>Create Contest</h2>
          //   <hr />
          //   <form onSubmit={handleContestSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          //     <label>Select Tournament:</label>
          //     <select name="tournament_id" value={contestData.tournament_id} onChange={handleContestChange} required>
          //       <option value="">Select a Tournament</option>
          //       {tournaments.map((tournament) => (
          //         <option key={tournament._id} value={tournament._id}>{tournament.tournament_name}</option>
          //       ))}
          //     </select>

          //     <label>Contest Name:</label>
          //     <input type="text" name="contest_name" value={contestData.contest_name} onChange={handleContestChange} required />

          //     <label>Prize Pool:</label>
          //     <input type="number" name="prize_pool" value={contestData.prize_pool} onChange={handleContestChange} required />

          //     <label>Entry Price:</label>
          //     <input type="number" name="entry_price" value={contestData.entry_price} onChange={handleContestChange} required />

          //     <label>Total Spots:</label>
          //     <input type="number" name="total_spots" value={contestData.total_spots} onChange={handleContestChange} required />

          //     <label>Entries:</label>
          //     <input type="number" name="entries" value={contestData.entries} onChange={handleContestChange} required />

          //     <button type="submit">Create Contest</button>
          //   </form>
          // </div>

          <div>
  <h2>Create Contest</h2>
  <hr />
  <form onSubmit={handleContestSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    <label>Select Tournament:</label>
    <select name="tournament_id" value={contestData.tournament_id} onChange={handleContestChange} required>
      <option value="">Select a Tournament</option>
      {tournaments.map((tournament) => (
        <option key={tournament._id} value={tournament._id}>{tournament.tournament_name}</option>
      ))}
    </select>

    <label>Contest Name:</label>
    <input type="text" name="contest_name" value={contestData.contest_name} onChange={handleContestChange} required />

    <label>Prize Pool:</label>
    <input type="number" name="prize_pool" value={contestData.prize_pool} onChange={handleContestChange} required />

    <label>Entry Price:</label>
    <input type="number" name="entry_price" value={contestData.entry_price} onChange={handleContestChange} required />

    <label>Total Spots:</label>
    <input type="number" name="total_spots" value={contestData.total_spots} onChange={handleContestChange} required />

    <label>Entries:</label>
    <input type="number" name="entries" value={contestData.entries} onChange={handleContestChange} required />

    {/* ➕ Added Feature: Contest Type Dropdown */}
    <label>Contest Type:</label>
    <select name="contest_type" value={contestData.contest_type} onChange={handleContestChange} required>
      <option value="">Select Contest Type</option>
      <option value="Trending Now">Trending Now</option>
      <option value="Only for Beginners">Only for Beginners</option>
      <option value="Multiplier Contests">Multiplier Contests</option>
      <option value="2x Winnings">2x Winnings</option>
      <option value="High Entry = High Rewards">High Entry = High Rewards</option>
      <option value="Head to Head">Head to Head</option>
      <option value="Low Entry Contests">Low Entry Contests</option>
      <option value="Big Winnings">Big Winnings</option>
      <option value="Winner Takes All">Winner Takes All</option>
      <option value="Custom (Manually Enter)">Custom (Manually Enter)</option>
    </select>

    {/* ➕ Added Feature: Number of Contests to Create */}
    <label>Number of Contests:</label>
    <input type="number" name="contest_count" value={contestData.contest_count || 1} onChange={handleContestChange} min="1" required />

    <button type="submit">Create Contest</button>
  </form>
</div>

        )}
      </div>
    </div>
  );
};

export default TournamentForm;
