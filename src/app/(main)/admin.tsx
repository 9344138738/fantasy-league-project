// import React, { useState } from "react";
// import { View, Text, TextInput, Button, TouchableOpacity, Image } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";

// const AdminTournamentCreation = () => {
//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   return (
//     <View style={{ flex: 1, padding: 20, backgroundColor: "#f8f8f8" }}>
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

//         <InputField label="Tournament League:" />
//         <InputField label="Venue:" />

//         {/* Date Time Picker */}
//         <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 5 }}>Start Date and Time:</Text>
//         <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.inputField}>
//           <Text>{date.toLocaleString()}</Text>
//         </TouchableOpacity>
//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="datetime"
//             display="default"
//             onChange={(event, selectedDate) => {
//               setShowDatePicker(false);
//               if (selectedDate) setDate(selectedDate);
//             }}
//           />
//         )}

//         <InputField label="Prize Pool Amount:" />
//         <InputField label="Total Spots:" />
//         <InputField label="Profit Percentage:" />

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
//       </View>m
//     </View>
//   );
// };

// const InputField = ({ label }) => (
//   <View style={{ marginBottom: 15 }}>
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
//       {/* <TouchableOpacity style={styles.imageUpload}>
//         <Text>Upload</Text>
//       </TouchableOpacity> */}
//     </View>
//   </View>
// );

// const styles = {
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






// import React, { useState } from "react";
// import { View, Text, TextInput, Button, TouchableOpacity, ScrollView } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";

// const AdminTournamentCreation = () => {
//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   return (
//     <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#f8f8f8" }}>
//       {/* Header */}
//       <View style={{ flexDirection: "row" as const, justifyContent: "space-between", alignItems: "center", paddingBottom: 20 }}>
//         <TouchableOpacity>
//           <Text style={{ fontSize: 20, fontWeight: "bold" }}>☰</Text>
//         </TouchableOpacity>
//         <Text style={{ fontSize: 24, fontWeight: "bold" }}>Fantasy League</Text>
//       </View>
      
//       {/* Main Container */}
//       <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5 }}>
//         <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Add Tournament</Text>
//         <View style={{ height: 1, backgroundColor: "#ddd", marginBottom: 15 }} />

//         {/* Tournament League and Venue on the same row */}
//         <View style={{ flexDirection: "row" as const, justifyContent: "space-between", marginBottom: 15 }}>
//           <InputField label="Tournament League:" style={{ flex: 1, marginRight: 10 }} />
//           <InputField label="Venue:" style={{ flex: 1 }} />
//         </View>

//         {/* Date and Time Picker on the same row */}
//         <View style={{ flexDirection: "row" as const, justifyContent: "space-between", marginBottom: 15 }}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 5 }}>Start Date:</Text>
//             <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.inputField}>
//               <Text>{date.toDateString()}</Text>
//             </TouchableOpacity>
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 5 }}>Start Time:</Text>
//             <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.inputField}>
//               <Text>{date.toLocaleTimeString()}</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="datetime"
//             display="default"
//             onChange={(event, selectedDate) => {
//               setShowDatePicker(false);
//               if (selectedDate) setDate(selectedDate);
//             }}
//           />
//         )}

//         {/* Prize Pool Amount and Profit Percentage on the same row */}
//         <View style={{ flexDirection: "row" as const, justifyContent: "space-between", marginBottom: 15 }}>
//           <InputField label="Prize Pool Amount:" style={{ flex: 1, marginRight: 10 }} />
//           <InputField label="Profit Percentage:" style={{ flex: 1 }} />
//         </View>

//         <InputField label="Total Spots:" />

//         {/* Teams Section */}
//         <TeamInput teamName="Team 1" />
//         <TeamInput teamName="Team 2" />

//         {/* Buttons */}
//         <View style={{ flexDirection: "row" as const, justifyContent: "center", marginTop: 20 }}>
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

// const InputField = ({ label, style }: { label: string; style?: any }) => (
//   <View style={[{ marginBottom: 15 }, style]}>
//     <Text style={{ fontSize: 16, fontWeight: "500" }}>{label}</Text>
//     <TextInput style={styles.inputField} />
//   </View>
// );

// const TeamInput = ({ teamName }: { teamName: string }) => (
//   <View style={{ flexDirection: "row" as const, alignItems: "center", justifyContent: "space-between", marginBottom: 15 }}>
//     <View style={{ flex: 1, marginRight: 10 }}>
//       <Text style={{ fontSize: 16, fontWeight: "500" }}>{teamName}:</Text>
//       <TextInput style={styles.inputField} />
//     </View>
//     <View>
//       <Text style={{ fontSize: 16, fontWeight: "500" }}>{teamName} Logo:</Text>
//     </View>
//   </View>
// );

// const styles = {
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
//     justifyContent: "center" as const,
//     alignItems: "center" as const,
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
//     start_date: "",
//     end_date: "",
//     entry_fee: "",
//     prize_pool: "",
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
//     <form onSubmit={handleSubmit}>
//       <input type="text" name="tournament_name" placeholder="Tournament Name" onChange={handleChange} required />
//       <input type="datetime-local" name="start_date" onChange={handleChange} required />
//       <input type="datetime-local" name="end_date" onChange={handleChange} required />
//       <input type="number" name="entry_fee" placeholder="Entry Fee" onChange={handleChange} required />
//       <input type="number" name="prize_pool" placeholder="Prize Pool" onChange={handleChange} required />
//       <input type="file" onChange={(e) => handleFileChange(e, 1)} required />
//       <input type="file" onChange={(e) => handleFileChange(e, 2)} required />
//       <button type="submit">Create Tournament</button>
//     </form>
//   );
// };

// export default TournamentForm;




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
//     <div style={{ display: "flex", height: "100vh" }}>
//       {/* Sidebar */}
//       <div style={{ width: "20px", background: "#333", color: "#FFFFFF", padding: "10px" }}>
//         <h2>☰</h2>
//       </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
//         <h1 style={{ textAlign: "center" }}>Fantasy League</h1>

//         <div style={{ width: "80%", margin: "auto", background: "#f4f4f4", padding: "20px", borderRadius: "10px" }}>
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





import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, Image, TouchableOpacity } from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

const API_URL = "your_backend_url";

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
      setTournaments(response.data.tournaments || []);  // Ensure it's an array
    } catch (error) {
      console.error("Error fetching tournaments:", error);
      setTournaments([]);  // Fallback to an empty array
    }
  };
  

  const pickImage = async (setImage) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, 
      quality: 1,
    });

    if (!result.canceled) {
      let localUri = result.assets[0].uri;
      let filename = localUri.split("/").pop();
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : `image`;

      setImage({ uri: localUri, name: filename, type });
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
      if (team1Logo) formData.append("team1_logo", team1Logo);
      formData.append("team2_name", team2Name);
      if (team2Logo) formData.append("team2_logo", team2Logo);
      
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
      {tournaments?.length > 0 && (
  <FlatList
    data={tournaments.filter(t => !t.published)}
    keyExtractor={(item) => item._id}
    renderItem={({ item }) => (
      <View>
        <Text>{item.tournament_name}</Text>
        {item.team1?.logo && (
          <Image source={{ uri: `data:image/png;base64,${item.team1.logo}` }} style={{ width: 50, height: 50 }} />
        )}
        <Text>VS</Text>
        {item.team2?.logo && (
          <Image source={{ uri: `data:image/png;base64,${item.team2.logo}` }} style={{ width: 50, height: 50 }} />
        )}
        <Button title="Publish" onPress={() => publishTournament(item._id)} />
      </View>
    )}
  />
)}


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
