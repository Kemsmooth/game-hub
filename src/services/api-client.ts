import axios from "axios";

export default axios.create({
    baseURL: "https://api.rawg.io/api",
    params: {
        key: "29c272488f0b4865bce0b28d36e3941d"
    }
})