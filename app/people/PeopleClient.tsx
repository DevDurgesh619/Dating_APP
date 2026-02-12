"use client"

import { OtherProfileModal } from "../components/otherProfileModal"
import { PeopleModel } from "../components/PeopleModel"
import { useUserIndexStore } from "../ZustandStore/store"

export default function PeopleClient({users,activeUser}:{users:any,activeUser:any}){
    const userIndex = useUserIndexStore((state)=>state.userIndex)
    let totalUsers = users
    return (
        <div>
            <PeopleModel
                    user={totalUsers[userIndex!]}
                    prompts={totalUsers[userIndex!]?.prompts}
                    Photos={totalUsers[userIndex!]?.photos}
                    activeUser={activeUser}
                   // close modal
                />
        </div>
    )
}