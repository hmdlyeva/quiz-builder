import axios from "axios";
const apiURL = "http://localhost:8080/";

export const apiConfig = {
  baseUrl: `${apiURL}`,
};

export const api = axios.create({
  baseURL: apiConfig.baseUrl,
});
