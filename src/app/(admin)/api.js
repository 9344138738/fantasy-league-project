// import axios from "axios";

// const API_URL = "http://localhost:8000";

// export const createTournament = async (formData) => {
//   return await axios.post(`${API_URL}/create_tournament/`, formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });
// };

// export const fetchTournaments = async () => {
//   return await axios.get(`${API_URL}/get_tournaments/`);
// };

// export const approveTournament = async (id) => {
//   return await axios.post(`${API_URL}/approve_tournament/${id}`);
// };

// export const fetchApprovedTournaments = async () => {
//   return await axios.get(`${API_URL}/get_approved_tournaments/`);
// };



import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

export const getTournaments = async () => {
    const response = await axios.get(`${API_BASE_URL}/tournaments/`);
    return response.data;
};

export const getContests = async (tournamentName) => {
    const response = await axios.get(`${API_BASE_URL}/contests/${tournamentName}`);
    return response.data;
};

export const createContest = async (contestData) => {
    const response = await axios.post(`${API_BASE_URL}/create_contest/`, contestData);
    return response.data;
};
