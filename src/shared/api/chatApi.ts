import { MESSAGE_API } from "./config";
import { apiRequest } from "./client";
import { MessageResponse } from "../types/chat";

export async function fetchConversation(
    userId: number
) {
    return await apiRequest<MessageResponse[]>(
        `${MESSAGE_API}/${userId}`
    );
}
