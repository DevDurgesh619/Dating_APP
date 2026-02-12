"use client"

import { usePathname } from "next/navigation"
import Topbar from "../components/onboardingComponents/topbar"
import { useUserStore } from "../ZustandStore/store";
import { OtherProfileModal } from "../components/otherProfileModal";
import { LikedCCards } from "./like-c";

export default function ChatListClient({user}:{user:any}){
    const  pathname = usePathname();
    const pageName = pathname.substring(pathname.lastIndexOf("/")+1)
    const selectedUser = useUserStore(state => state.selectedUser)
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
                <LikedCCards user={user}/>
            </div>
        </div>}
        </div>
    )
}