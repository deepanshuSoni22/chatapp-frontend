import { MessageResponse } from "../../../shared/types/chat";

type MessageBubbleProps = {
    message: MessageResponse;
    isOwnMessage: boolean;
};

function formatTimestamp(value: string) {
    const date =
        new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return date.toLocaleString();
}

export function MessageBubble({
    message,
    isOwnMessage
}: MessageBubbleProps) {
    return (
        <div
            className={`d-flex mb-3 ${isOwnMessage ? "justify-content-end" : "justify-content-start"}`}
        >
            <div
                className={`p-3 rounded-3 ${isOwnMessage ? "bg-primary text-white" : "bg-body-tertiary"}`}
                style={{ maxWidth: "85%" }}
            >
                <div className="small fw-semibold mb-1">
                    {message.senderUsername}
                </div>
                <div>{message.content}</div>
                <div className={`small mt-2 ${isOwnMessage ? "text-white-50" : "text-body-secondary"}`}>
                    {formatTimestamp(
                        message.timeStamp
                    )}
                </div>
            </div>
        </div>
    );
}
