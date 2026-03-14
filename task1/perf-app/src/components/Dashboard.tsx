import { useState } from "react";
import { UserCard } from "./UserCard";
import { AnalyticsChart } from "./AnalyticsChart";
import { ParentComponent } from "./Button";

interface User {
  id: number;
  name: string;
  email: string;
}

export function Dashboard() {
    const [count, setCount] = useState(0);

    const [user] = useState<User>({
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com"
    });

    const [items] = useState(["item 1", "item 2", "item 3"]);

    console.log("Dashboard rendered");

    return (
        <div>
            <h1>Dashboard (count: {count})</h1>

            <button onClick={() => setCount(count + 1)}>Increment Count</button>

            <UserCard user={user} />

            <AnalyticsChart items={items} />

            <ParentComponent />
        </div>
    );
}