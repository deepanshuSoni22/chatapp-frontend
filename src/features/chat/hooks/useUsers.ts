import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../../../shared/api/authApi";
import { useAuth } from "../../auth/context/AuthContext";

export function useUsers() {

    const { currentUser } =
        useAuth();

    return useQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
        select(users) {
            return users.filter(
                (user) =>
                    user.username !==
                    currentUser?.username
            );
        },
        enabled: Boolean(currentUser)
    });
}
