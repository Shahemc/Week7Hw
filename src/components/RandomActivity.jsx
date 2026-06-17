import { useState, useEffect } from "react";

function RandomActivity() {
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchActivity();
    }, []);

    async function fetchActivity() {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("https://bored-api.appbrewery.com/random");

            if (!response.ok) throw new Error("Failed to fetch activity");
            const data = await response.json();
            setActivity(data);
            
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error.message}</p>

    return (
        <div>
            {activity && (
                <div>
                    <h2>{activity.activity}</h2>
                    <p>Type: {activity.type}</p>
                    <p>Participants: {activity.participants}</p>
                </div>
            )}
            <button onClick={fetchActivity}>Get Another Activity</button>
        </div>
    );
}

export default RandomActivity;