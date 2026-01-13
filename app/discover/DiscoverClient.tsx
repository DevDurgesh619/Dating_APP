"use client"
import { usePathname } from "next/navigation";
import Topbar from "../components/onboardingComponents/topbar";
import { SameInterests, SamePrefrence, SameReligion } from "./Recommendation-card";
import { useUserStore } from "../ZustandStore/store";
import { OtherProfileModal } from "../components/otherProfileModal";
export default function DiscoverClient({user}:{user:any}){
    const pathnaem = usePathname();
    const pageName = pathnaem.substring(pathnaem.lastIndexOf('/') + 1)
    const selectedUser = useUserStore(state =>state.selectedUser)
    const setSelectedUser = useUserStore(state => state.setSelectedUser)   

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
                <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto ml-[6px] pb-16">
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