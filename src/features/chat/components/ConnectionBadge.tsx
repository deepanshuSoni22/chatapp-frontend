import { ConnectionStatus } from "../hooks/useChatSocket";

type ConnectionBadgeProps = {
    status: ConnectionStatus;
};

const statusClassMap: Record<
    ConnectionStatus,
    string
> = {
    connected: "bg-success-subtle text-success-emphasis",
    connecting: "bg-warning-subtle text-warning-emphasis",
    disconnected: "bg-secondary-subtle text-secondary-emphasis",
    failed: "bg-danger-subtle text-danger-emphasis"
};

export function ConnectionBadge({
    status
}: ConnectionBadgeProps) {
    return (
        <span
            className={`badge ${statusClassMap[status]}`}
        >
            {status}
        </span>
    );
}
