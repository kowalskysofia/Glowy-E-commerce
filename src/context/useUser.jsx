
import { useContext } from "react";
import { UserContext } from "./UserProvider";

function useUser() {
    return useContext(UserContext);
}

export default useUser;
