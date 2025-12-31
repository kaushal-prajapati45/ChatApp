import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react"; // ✅ Changed: useEffect hata kar useMemo lagaya
import {
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
} from "../lib/api";
import { Link } from "react-router-dom";
import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon } from "lucide-react";

import FriendCard, { getLanguageFlag } from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const HomePage = () => {
  const queryClient = useQueryClient();

  // 1. FRIENDS DATA FETCH
  const { data: friendsData, isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  // Safe Extraction for Friends (Backend seedha array bhejta hai ya object)
  const friends = Array.isArray(friendsData) ? friendsData : friendsData?.friends || [];

  // 2. RECOMMENDED USERS FETCH
  const { data: usersData, isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  // ✅ FIX: Backend bhej raha hai { recommendedUsers: [...] }
  // Pehle code 'users' dhoond raha tha jo exist nahi karta tha.
  const recommendedUsers = usersData?.recommendedUsers || [];

  // 3. OUTGOING REQUESTS FETCH
  const { data: outgoingFriendReqs } = useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  // 4. SEND REQUEST MUTATION
  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] });
    },
  });

  // ✅ OPTIMIZATION: useEffect ki jagah useMemo (Faster & No Warnings)
  // Ye automatically calculate karega ki kis-kis ko request bheji hui hai
  const outgoingRequestsIds = useMemo(() => {
    if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
      // Backend object structure ke hisaab se recipient ID nikalo
      // Kabhi backend { outgoingRequests: [...] } bhejta hai, kabhi seedha array.
      // Hum safe side ke liye check kar lenge.
      const reqs = Array.isArray(outgoingFriendReqs) 
        ? outgoingFriendReqs 
        : outgoingFriendReqs?.outgoingRequests || [];

      return new Set(reqs.map((req) => req.recipient._id));
    }
    return new Set();
  }, [outgoingFriendReqs]);

  // ✨ UI COMPONENT: Skeleton Loader
  const UserSkeleton = () => (
    <div className="card bg-base-200 animate-pulse h-64">
      <div className="card-body p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="skeleton size-16 rounded-full shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-3/4"></div>
            <div className="skeleton h-3 w-1/2"></div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="skeleton h-6 w-20 rounded-full"></div>
          <div className="skeleton h-6 w-20 rounded-full"></div>
        </div>
        <div className="skeleton h-12 w-full rounded"></div>
        <div className="skeleton h-10 w-full rounded mt-auto"></div>
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
      <div className="container mx-auto space-y-12">
        
        {/* === SECTION 1: YOUR FRIENDS === */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content">
                Your Friends
              </h2>
              <p className="text-base-content/60 text-sm mt-1">People you are connected with</p>
            </div>
            <Link to="/notifications" className="btn btn-outline gap-2 group">
              <UsersIcon className="size-4 group-hover:scale-110 transition-transform" />
              Friend Requests
            </Link>
          </div>

          {loadingFriends ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {[...Array(4)].map((_, i) => <UserSkeleton key={i} />)}
            </div>
          ) : friends.length === 0 ? (
            <NoFriendsFound />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {friends.map((friend) => (
                <FriendCard key={friend._id} friend={friend} />
              ))}
            </div>
          )}
        </section>

        {/* === SECTION 2: RECOMMENDATIONS === */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                Meet New Learners
              </h2>
              <p className="text-base-content/60 text-sm mt-1">
                Discover perfect language exchange partners based on your profile
              </p>
            </div>
          </div>

          {loadingUsers ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <UserSkeleton key={i} />)}
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className="card bg-base-200 border-2 border-dashed border-base-300 p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <UsersIcon className="size-16 mx-auto text-base-content/20" />
                <h3 className="font-bold text-xl">No recommendations yet</h3>
                <p className="text-base-content/60">
                  We're looking for the best matches for you. Try updating your profile languages to see more people!
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

                return (
                  <div
                    key={user._id}
                    className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200 group"
                  >
                    <div className="card-body p-6">
                      {/* Header: Avatar & Name */}
                      <div className="flex items-start gap-4">
                        <div className="avatar">
                          <div className="size-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                            <img 
                              src={user.profilePic || "/avatar.png"} 
                              alt={user.fullName} 
                              className="object-cover"
                            />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg truncate" title={user.fullName}>
                            {user.fullName}
                          </h3>
                          {user.location && (
                            <div className="flex items-center text-xs text-base-content/60 mt-1">
                              <MapPinIcon className="size-3 mr-1 shrink-0" />
                              <span className="truncate">{user.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Languages Badges */}
                      <div className="flex flex-wrap gap-2 my-2">
                        {user.nativeLanguage && (
                          <div className="badge badge-neutral gap-1 py-3 px-3">
                            <span className="text-lg">{getLanguageFlag(user.nativeLanguage)}</span>
                            <span className="text-xs font-medium">Native</span>
                          </div>
                        )}
                        {user.learningLanguage && (
                          <div className="badge badge-primary badge-outline gap-1 py-3 px-3">
                            <span className="text-lg">{getLanguageFlag(user.learningLanguage)}</span>
                            <span className="text-xs font-medium">Learning</span>
                          </div>
                        )}
                      </div>

                      {/* Bio */}
                      <div className="grow">
                         <p className="text-sm text-base-content/70 line-clamp-2 min-h-[2.5rem]">
                          {user.bio || "No bio available"}
                        </p>
                      </div>

                      {/* Action Button */}
                      <div className="card-actions mt-2">
                        <button
                          className={`btn w-full gap-2 transition-all duration-200 ${
                            hasRequestBeenSent 
                              ? "btn-disabled bg-base-300 text-base-content/50" 
                              : "btn-primary shadow-md hover:shadow-primary/50"
                          }`}
                          onClick={() => sendRequestMutation(user._id)}
                          disabled={hasRequestBeenSent || isPending}
                        >
                          {hasRequestBeenSent ? (
                            <>
                              <CheckCircleIcon className="size-5" />
                              <span>Request Sent</span>
                            </>
                          ) : (
                            <>
                              <UserPlusIcon className="size-5" />
                              <span>Connect</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;