import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

function ProfilePage() {
    const { email, token } = useAuth();
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchTodos() {
            try {
            const response = await fetch("/api/tasks?limit=100", {
                headers: {
                "X-CSRF-TOKEN": token,
                },
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error("Failed to fetch todos");
            }

            const data = await response.json();
            setTodos(data.tasks);

            } catch (err) {
            setError(err.message);
            } finally {
            setIsLoading(false);
            }
        }

        fetchTodos();
        }, [token]);

    const total = todos.length;
    const completed = todos.filter(todo => todo.isCompleted).length;
    const active = total - completed;
    const completionPercentage = total > 0 ? (completed / total) * 100 : 0;

    if (isLoading) {
      return <p>Loading profile...</p>;
    }

    if (error) {
      return <p role="alert">{error}</p>;
    }

    return (
        <div>
        <h2>My Profile</h2>
        <p>Email: {email}</p>
        <p>Total tasks: {total}</p>
        <p>Completed tasks: {completed}</p>
        <p>Active tasks: {active}</p>
        <p>Completion percentage: {completionPercentage.toFixed(2)}%</p>
        </div>
    );
}

export default ProfilePage;