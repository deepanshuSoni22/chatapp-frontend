import { User } from "../../../shared/types/auth";
import { LoadingScreen } from "../../../shared/components/LoadingScreen";
import { useMinimumVisible } from "../../../shared/hooks/useMinimumVisible";

type UserListProps = {
    users: User[];
    selectedUserId?: number;
    isLoading: boolean;
    errorMessage?: string;
    onSelect: (user: User) => void;
};

export function UserList({
    users,
    selectedUserId,
    isLoading,
    errorMessage,
    onSelect
}: UserListProps) {

    const shouldShowLoading =
        useMinimumVisible(
            isLoading,
            600
        );

    if (shouldShowLoading) {
        return (
            <LoadingScreen
                inline
                label="Loading users..."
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

    if (users.length === 0) {
        return (
            <p className="text-body-secondary mb-0">
                No users available.
            </p>
        );
    }

    return (
        <div className="list-group">
            {users.map((user) => (
                <button
                    key={user.id ?? user.username}
                    type="button"
                    className={`list-group-item list-group-item-action text-start ${selectedUserId === user.id ? "active" : ""}`}
                    onClick={() => onSelect(user)}
                >
                    {user.username}
                </button>
            ))}
        </div>
    );
}
