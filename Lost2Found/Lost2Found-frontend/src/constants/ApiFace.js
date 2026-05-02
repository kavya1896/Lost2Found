import axios from 'axios';

const api2 = axios.create({
  baseURL: 'https://3d6b3a625a25.ngrok-free.app', // your backend root
});

export default api2;
