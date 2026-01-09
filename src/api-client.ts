import axios from "axios";
import { CanceledError } from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params:  {
    key: "e4570f3dde1547a29006e09f5e3fb75c"
  }
});

export { CanceledError };
