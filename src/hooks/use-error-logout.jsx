import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { setUserLogout } from "@/redux/slices/authSlice";

const useErrorLogout = () => {
  const dispatch = useDispatch();

  const handleErrorLogout = (error, otherTitle = "Error occured") => {
    
    // Check if the error indicates an authentication issue
    if (error.response.status === 401) {
        dispatch(setUserLogout());
      toast.error("Session expired or unauthorized access. Please log in again.");
      
    } else {
      toast.error(error?.response?.data?.message || "An unexpected error occurred.");
    }
  };

  return { handleErrorLogout };
}

export default useErrorLogout;