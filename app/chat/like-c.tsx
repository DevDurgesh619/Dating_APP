"use client"

import { useUserStore } from "../ZustandStore/store";
import { LikeCard } from "../components/like-card";
import { socket } from "../socket/client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

export function LikedCCards({user}:{user:any}){

    const setSelectedUser = useUserStore(state => state.setSelectedUser)

    // ✅ React Query fetch
    const { data, isLoading, isError } = useQuery({
        queryKey: ["myChats", user.id],
        queryFn: async () => {
            const res = await fetch(`/api/my-chats?user=${user.id}`)
            if(!res.ok) throw new Error("Failed to fetch")
            return res.json()
        },
        staleTime: 1000 * 60 * 5,
    })

    const users = data?.users || []

    if(isLoading && !data){
        return <div>Data loading .... please wait</div>
    }

    if(isError){
        return <div>Error: something went wrong</div>
    }

    return(
        <div className=" w-full h-auto bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">People liked you</h3>

            <div className="sm:grid sm:grid-cols-3 grid grid-cols-1 pt-3 pl-4 pr-4">
            {users.map((u: any) => (
                <div key={u.id} className="space-y-2 mb-2">
                    <div className="w-full sm:w-48 sm:h-[225px] bg-sky-100 rounded-xl sm:flex sm:flex-col flex flex-row items-center justify-between">

                        <div onClick={() => setSelectedUser(u)}>
                            <LikeCard
                                name={u.name}
                                age={u.age}
                                url={u.photos[0]?.url}
                            />
                        </div>

                        <Link
                            className="bg-sky-700 text-white text-sm px-2 py-1 rounded-xl mb-2 mr-2"
                            href={`/chat/${u.chatId}`}
                        >
                            chat
                        </Link>

                    </div>
                </div>
            ))}
            </div>
        </div>
    )
}
