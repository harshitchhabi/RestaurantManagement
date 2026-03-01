import axios from "axios";
import { useEffect } from "react";
import { toast } from "react-toastify";
const axiosSecure = axios.create({
  baseURL: "https://restaurant-management-server-three-gules.vercel.app",
  withCredentials: true,
});

const useAxios = () => {
  useEffect(() => {
    axiosSecure.interceptors.response.use(
      (res) => {
        return res;
      },
      (error) => {
        if (error.response?.status === 401 || error.response?.status === 403) {
          toast.warn("Unauthorized Action");
        } else if (!error.response || error.code === 'ERR_NETWORK') {
          toast.error("Server is currently unreachable. Displaying fallback UI.", { toastId: 'network-err' });
          // Return a safe dummy object so components don't crash when calling .map() on res.data
          return Promise.resolve({ data: [] });
        }
        return Promise.reject(error);
      }
    );
  }, []);
  return axiosSecure;
};

export default useAxios;
