import { useState } from "react";
import axios from "axios";

const EditTournament = ({ tournament, onBack }) => {
  const [formData, setFormData] = useState(tournament);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const updateTournament = async () => {
    await axios.put(`http://localhost:8000/admin/update-tournament/${formData._id}`, formData);
    alert("Tournament updated successfully!");
    onBack();
  };

  return (
    <div>
      <h2>Edit Tournament</h2>
      <input type="text" name="tournament_name" value={formData.tournament_name} onChange={handleChange} />
      <input type="text" name="venue" value={formData.venue} onChange={handleChange} />
      <input type="number" name="prize_pool" value={formData.prize_pool} onChange={handleChange} />
      <button onClick={updateTournament}>Update</button>
      <button onClick={onBack}>Cancel</button>
    </div>
  );
};

export default EditTournament;
