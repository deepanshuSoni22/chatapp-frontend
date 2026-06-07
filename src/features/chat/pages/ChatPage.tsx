import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { useConversation } from "../hooks/useConversation";
import { useAuth } from "../../auth/context/AuthContext";
import { User } from "../../../shared/types/auth";
import { MessageResponse } from "../../../shared/types/chat";
import { useChatSocket } from "../hooks/useChatSocket";
import { UserList } from "../components/UserList";
import { MessageList } from "../components/MessageList";
import { MessageComposer } from "../components/MessageComposer";
import { ConnectionBadge } from "../components/ConnectionBadge";

function sortMessages(
    messages: MessageResponse[]
) {
    return [...messages].sort(
        (left, right) =>
            new Date(left.timeStamp).getTime() -
            new Date(right.timeStamp).getTime()
    );
}

function isMessageForSelectedConversation(
    message: MessageResponse,
    currentUsername: string,
    selectedUser: User | null
) {

    if (!selectedUser?.id) {
        return false;
    }

    const sentToSelectedUser =
        message.senderUsername ===
            currentUsername &&
        message.receiverId ===
            selectedUser.id;

    const receivedFromSelectedUser =
        message.senderId ===
            selectedUser.id &&
        message.receiverUsername ===
            currentUsername;

    return sentToSelectedUser ||
        receivedFromSelectedUser;
}

export function ChatPage() {

    const navigate =
        useNavigate();
    const {
        currentUser,
        logout
    } = useAuth();
    const [selectedUser, setSelectedUser] =
        useState<User | null>(null);
    const [liveMessages, setLiveMessages] =
        useState<MessageResponse[]>([]);
    const [sendError, setSendError] =
        useState<string | null>(null);

    const usersQuery =
        useUsers();
    const conversationQuery =
        useConversation(selectedUser?.id);

    useEffect(() => {

        if (
            !selectedUser &&
            usersQuery.data &&
            usersQuery.data.length > 0
        ) {
            setSelectedUser(
                usersQuery.data[0]
            );
        }
    }, [
        selectedUser,
        usersQuery.data
    ]);

    useEffect(() => {
        setLiveMessages([]);
    }, [selectedUser?.id]);

    const socket = useChatSocket(
        Boolean(currentUser),
        (message) => {

            if (!currentUser) {
                return;
            }

            const isRelatedToOpenChat =
                isMessageForSelectedConversation(
                    message,
                    currentUser.username,
                    selectedUser
                );

            console.log(
                "[chat-page] message received",
                {
                    selectedUser,
                    currentUsername:
                        currentUser.username,
                    isRelatedToOpenChat,
                    message
                }
            );

            if (!isRelatedToOpenChat) {
                console.log(
                    "[chat-page] message ignored for current open chat"
                );
                return;
            }

            setLiveMessages(
                (previousMessages) => {

                    const alreadyPresent =
                        previousMessages.some(
                            (previousMessage) =>
                                previousMessage.id ===
                                message.id
                        );

                    if (alreadyPresent) {
                        console.log(
                            "[chat-page] duplicate live message ignored",
                            message.id
                        );
                        return previousMessages;
                    }

                    console.log(
                        "[chat-page] appending live message",
                        message
                    );

                    return sortMessages([
                        ...previousMessages,
                        message
                    ]);
                }
            );
        }
    );

    const mergedMessages = useMemo(() => {

        const history =
            conversationQuery.data || [];

        const allMessages = [
            ...history,
            ...liveMessages
        ];

        const uniqueMessages =
            Array.from(
                new Map(
                    allMessages.map(
                        (message) => [
                            message.id,
                            message
                        ]
                    )
                ).values()
            );

        return sortMessages(
            uniqueMessages
        );
    }, [
        conversationQuery.data,
        liveMessages
    ]);

    async function handleLogout() {
        logout();
        navigate("/login", {
            replace: true
        });
    }

    async function handleSend(
        content: string
    ) {

        if (!selectedUser?.id) {
            return;
        }

        setSendError(null);

        try {

            console.log(
                "[chat-page] publishing message",
                {
                    receiverId:
                        selectedUser.id,
                    content
                }
            );

            socket.sendMessage({
                receiverId:
                    selectedUser.id,
                content
            });

        } catch (error) {
            setSendError(
                "Message could not be sent."
            );
        }
    }

    if (!currentUser) {
        return null;
    }

    return (
        <div className="min-vh-100 bg-body-tertiary py-3">
            <div className="container">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
                    <div>
                        <h1 className="h3 mb-1">
                            Chat
                        </h1>
                        <p className="text-body-secondary mb-0">
                            Signed in as{" "}
                            <strong>
                                {currentUser.username}
                            </strong>
                        </p>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <span className="small text-body-secondary">
                            Status
                        </span>
                        <ConnectionBadge
                            status={
                                socket.status
                            }
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                <div className="row g-3">
                    <div className="col-12 col-lg-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-header">
                                Users
                            </div>
                            <div className="card-body">
                                <UserList
                                    users={
                                        usersQuery.data ||
                                        []
                                    }
                                    selectedUserId={
                                        selectedUser?.id
                                    }
                                    isLoading={
                                        usersQuery.isLoading
                                    }
                                    errorMessage={
                                        usersQuery.error instanceof Error
                                            ? usersQuery.error.message
                                            : undefined
                                    }
                                    onSelect={
                                        setSelectedUser
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-lg-8">
                        <div className="card shadow-sm chat-shell">
                            <div className="card-header">
                                {selectedUser
                                    ? `Chat with ${selectedUser.username}`
                                    : "Conversation"}
                            </div>

                            <div className="card-body chat-messages">
                                <MessageList
                                    messages={
                                        mergedMessages
                                    }
                                    currentUsername={
                                        currentUser.username
                                    }
                                    selectedUser={
                                        selectedUser
                                    }
                                    isLoading={
                                        conversationQuery.isLoading
                                    }
                                    errorMessage={
                                        conversationQuery.error instanceof Error
                                            ? conversationQuery.error.message
                                            : undefined
                                    }
                                />
                            </div>

                            {sendError ? (
                                <div className="px-3 pb-2">
                                    <div className="alert alert-danger mb-0">
                                        {sendError}
                                    </div>
                                </div>
                            ) : null}

                            <MessageComposer
                                disabled={
                                    !selectedUser ||
                                    socket.status !==
                                        "connected"
                                }
                                onSend={handleSend}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
