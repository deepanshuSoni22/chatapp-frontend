import { useQuery } from "@tanstack/react-query";
import { fetchConversation } from "../../../shared/api/chatApi";

export function useConversation(
    selectedUserId?: number
) {
    return useQuery({
        queryKey: [
            "conversation",
            selectedUserId
        ],
        queryFn: () =>
            fetchConversation(
                selectedUserId!
            ),
        enabled: Boolean(selectedUserId)
    });
}
