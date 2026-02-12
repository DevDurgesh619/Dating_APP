"use client"
import { usePathname } from "next/navigation";
import Topbar from "../components/onboardingComponents/topbar";
import { SameInterests, SamePrefrence, SameReligion } from "./Recommendation-card";
import { useUserStore } from "../ZustandStore/store";
import { OtherProfileModal } from "../components/otherProfileModal";
import { useQuery } from "@tanstack/react-query";
export default function DiscoverClient({userId}:{userId:any}){
    
    const pathnaem = usePathname();
    const pageName = pathnaem.substring(pathnaem.lastIndexOf('/') + 1)
    const selectedUser = useUserStore(state =>state.selectedUser)
    const setSelectedUser = useUserStore(state => state.setSelectedUser)   
const { data, isLoading, isError, error } = useQuery({
  queryKey: ["ActiveUsers",userId],
  queryFn: async () => {
    const res = await fetch(
      `/api/userData`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            userId
        })
      }
    );
    if (!res.ok) throw new Error("Failed to fetch users data");
    return res.json();
  },
});

const user = data?.user || [];
if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error: {(error as Error).message}</div>;
    return (
        <div>
             {selectedUser ? (
                <OtherProfileModal
                    user={selectedUser}
                    prompts={selectedUser.prompts}
                    Photos={selectedUser.photos}
                    onClose={() => setSelectedUser(null)}   // close modal
                />
                ):
                <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-[90vh] w-auto overflow-y-auto ml-[6px] pb-16">
            <Topbar pageName={pageName}/>
            <div className="">
                <SamePrefrence gender={user.gender} lookingFor={user.lookingFor}/>
                 <SameReligion gender={user.gender} religion={user.religion}/>
                 <SameInterests gender={user.gender} interests={user.interests}/>
            </div>
                </div>
                }
        </div>
    )
}