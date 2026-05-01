import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://localhost:7081/api', //Port backend 
});

export default instance;