import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import ActivityCard from "../../components/ActivityCard";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";

const Dashboard = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/activities");
            setActivities(data.activities || []);
        } catch (error) {
            console.error("Failed to fetch activities:", error);
            toast.error("Failed to load activities");
        } finally {
            setLoading(false);
        }
    };

    const handleJoinActivity = async (activityId) => {
        try {
            await api.post(`/activities/${activityId}/join`);
            toast.success("Successfully joined activity!");
            fetchActivities();
        } catch (error) {
            const message = error.response?.data?.message || "Failed to join activity";
            toast.error(message);
        }
    };

    const handleDeleteActivity = async (activityId) => {
        const confirmed = window.confirm("Are you sure you want to delete this activity?");
        if (!confirmed) return;

        try {
            await api.delete(`/activities/${activityId}`);
            toast.success("Activity deleted successfully!");
            fetchActivities();
        } catch (error) {
            const message = error.response?.data?.message || "Failed to delete activity";
            toast.error(message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p className="text-gray-600">Loading activities...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Popular Activities */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                        Popular Activities
                    </h2>

                    {activities.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activities.map((activity) => (
                                <ActivityCard
                                    key={activity._id}
                                    activity={activity}
                                    onJoin={handleJoinActivity}
                                    onDelete={handleDeleteActivity}
                                    currentUser={user}
                                    showActions={true}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-600">No activities found.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
