import axios from 'axios';

const api = axios.create({
  baseURL: 'https://7fe5fd3f4415.ngrok-free.app', // your backend root
});

export default api;
