import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5001/clone-43e0a/us-central1/api"
});

export default instance;
