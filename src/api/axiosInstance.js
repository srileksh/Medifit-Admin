import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1", // common base URL
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // change to true if API requires cookies/sessions
});

 export default axiosInstance;