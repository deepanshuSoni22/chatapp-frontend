export type MessageRequest = {
    receiverId: number;
    content: string;
};

export type MessageResponse = {
    id: number;
    senderId: number;
    senderUsername: string;
    receiverId: number;
    receiverUsername: string;
    content: string;
    timeStamp: string;
};
