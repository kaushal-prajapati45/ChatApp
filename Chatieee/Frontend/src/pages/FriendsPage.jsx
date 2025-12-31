import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api"; // API function import
import FriendCard from "../components/FriendCard"; // Card component reuse karenge
import { UserX } from "lucide-react"; // Icon for empty state

const FriendsPage = () => {
  // Backend se friends fetch karo
  const { data: friendsData, isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  // Safe check for array
  const friends = Array.isArray(friendsData) ? friendsData : friendsData?.friends || [];

  return (
    <div className="min-h-screen bg-base-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col gap-2 border-b border-base-300 pb-4">
          <h1 className="text-3xl font-bold tracking-tight">My Connections</h1>
          <p className="text-base-content/70">
            You have {friends.length} {friends.length === 1 ? "friend" : "friends"} on Chatiee
          </p>
        </div>

        {/* Content Section */}
        {isLoading ? (
          // Loading Skeleton
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card bg-base-200 h-64 animate-pulse rounded-xl"></div>
            ))}
          </div>
        ) : friends.length === 0 ? (
          // Empty State (Agar koi dost nahi hai)
          <div className="flex flex-col items-center justify-center py-20 bg-base-200/50 rounded-xl border-2 border-dashed border-base-300">
            <div className="bg-base-200 p-4 rounded-full mb-4">
              <UserX className="size-10 opacity-50" />
            </div>
            <h3 className="text-xl font-bold">No friends yet</h3>
            <p className="text-base-content/60 mt-2 text-center max-w-sm">
              Connect with learners from the "Home" page to start chatting and sharing knowledge!
            </p>
          </div>
        ) : (
          // Friends Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {friends.map((friend) => (
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;