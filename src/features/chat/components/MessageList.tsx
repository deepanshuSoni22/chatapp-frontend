import { useEffect, useRef } from "react";
import { MessageResponse } from "../../../shared/types/chat";
import { User } from "../../../shared/types/auth";
import { MessageBubble } from "./MessageBubble";
import { LoadingScreen } from "../../../shared/components/LoadingScreen";
import { useMinimumVisible } from "../../../shared/hooks/useMinimumVisible";

type MessageListProps = {
    messages: MessageResponse[];
    currentUsername: string;
    selectedUser: User | null;
    isLoading: boolean;
    errorMessage?: string;
};

export function MessageList({
    messages,
    currentUsername,
    selectedUser,
    isLoading,
    errorMessage
}: MessageListProps) {

    const bottomRef =
        useRef<HTMLDivElement | null>(
            null
        );
    const shouldShowLoading =
        useMinimumVisible(
            isLoading,
            600
        );

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, selectedUser?.id]);

    if (!selectedUser) {
        return (
            <div className="d-flex align-items-center justify-content-center h-100 text-body-secondary">
                Select a user to start chatting.
            </div>
        );
    }

    if (shouldShowLoading) {
        return (
            <LoadingScreen
                inline
                label="Loading messages..."
            />
        );
    }

    if (errorMessage) {
        return (
            <div className="alert alert-danger mb-0">
                {errorMessage}
            </div>
        );
    }

    if (messages.length === 0) {
        return (
            <div className="d-flex align-items-center justify-content-center h-100 text-body-secondary">
                No messages yet with {selectedUser.username}.
            </div>
        );
    }

    return (
        <>
            {messages.map((message) => (
                <MessageBubble
                    key={`${message.id}-${message.timeStamp}`}
                    message={message}
                    isOwnMessage={
                        message.senderUsername ===
                        currentUsername
                    }
                />
            ))}
            <div ref={bottomRef} />
        </>
    );
}
