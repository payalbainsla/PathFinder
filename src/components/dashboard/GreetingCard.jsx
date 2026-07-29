import { useUser } from "../../context/UserContext";

function GreetingCard() {
    const { user } = useUser();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if(hour < 12) return "Good Morning";
        if(hour < 17) return "Good Afternoon";
        return "Good Evening";
    };

    return (
        <div className="mb-6">
            <h1 className="text-white text-2xl font-medium">
                {getGreeting()}, {user.name.split(" ")[0]}! 👋
            </h1>
            <p className="text-gray-400 text-sm mt-1">
                Welcome back — let's continue your learning journey.
            </p>
        </div>
    );
}

export default GreetingCard;