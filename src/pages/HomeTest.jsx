import { useLocation } from "react-router-dom";

export default function HomeTest() {
    const location = useLocation();

    const restaurants = location.state?.restaurants || [];

    return (
        <div>
            {/* <h1>Home Test Page 🍽️</h1> */}

            {restaurants.length === 0 ? (
                <p>No data received ❌</p>
            ) : (
                <ul>
                    {restaurants.map((r) => (
                        <li key={r.id}>{r.name}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}