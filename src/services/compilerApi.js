import axios from "axios";

const API = axios.create({
  baseURL: "https://judge0-ce.p.rapidapi.com",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",

    // TEMPORARY ONLY
    // later we move this to backend
    "X-RapidAPI-Key": "2b9daf8a67mshe79e5cc5b7cc9c0p15b335jsndcad6a60e711",
  },
});

export default API;