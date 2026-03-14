import { memo } from "react";

interface User {
    id: number;
    name: string;
    email: string;
}

interface UserCardProps {
    user: User;
}

export const UserCard = memo(function UserCard({ user }: UserCardProps) {
    console.log("UserCard rendered");

    return (
        <div className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
        </div>
    );
});

export const UserCardWithoutMemo = memo(
    function UserCardWithoutMemo({ user }: UserCardProps) {
        console.log("UserCardWithoutMemo rendered");

        return (
            <div>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
            </div>
        );
    },
    (prevProps, nextProps) => {
        return (
            prevProps.user.id === nextProps.user.id &&
            prevProps.user.name === nextProps.user.name &&
            prevProps.user.email === nextProps.user.email
        );
    }
);