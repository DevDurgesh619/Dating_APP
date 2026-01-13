"use client"

import { Gender, LookingFor, Religion } from "@prisma/client"
import { useEffect, useState } from "react"
import { DiscoverCard } from "../components/discover-card";
import { useUserStore } from "../ZustandStore/store";

export function SamePrefrence({lookingFor,gender}:
    {lookingFor:LookingFor,gender:Gender}){
        const [users,setUsers] = useState([null]);
        const [loading,setLoading] = useState(true);
        const [error,setError] = useState("");
        const selectedUser = useUserStore(state =>state.selectedUser)
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   
        useEffect(()=>{
            const fetchData  = async ()=>{
            try{
                const res = await fetch(`/api/discover/prefrence-search?lookingFor=${lookingFor}&gender=${gender}`,{
                    method:"GET",
                    headers:{"Content-Type":"application/json"},
                })
                if(!res.ok){
                    throw new Error(" Faild to fetch users data") 
                }
                const data = await res.json();
                setUsers(data.topUsers)
            }catch(e){
                console.error("This is the error :",e)
                setError("something went wrong")
            }finally{
                setLoading(false)
            }
            }
            fetchData()
    },[lookingFor,gender])
    if(loading) {
        return <div>Data loading ....  please wait</div>
    }
    if(error){
        return <div>Error: {error}</div>
    }
    return(
        <div className=" w-full h-72 bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Similar prefrences</h3>
            <div className="grid grid-cols-3 pt-3 pl-4 pr-4">
            {users?.map((user:any)=> 
            <div key={user.id}
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user.name} age={user.age} common={user.lookingFor} url={user.photos[0]?.url} />
            </div>
            )}
            </div> 
        </div>
    )
}
export function SameReligion({religion,gender}:
    {religion:Religion,gender:Gender}){
        const [users,setUsers] = useState([null]);
        const [loading,setLoading] = useState(true);
        const [error,setError] = useState("");
        const selectedUser = useUserStore(state =>state.selectedUser)
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   
        useEffect(()=>{
            const fetchData  = async ()=>{
            try{
                const res = await fetch(`/api/discover/religion-search?religion=${religion}&gender=${gender}`,{
                    method:"GET",
                    headers:{"Content-Type":"application/json"},
                })
                if(!res.ok){
                    throw new Error(" Faild to fetch users data") 
                }
                const data = await res.json();
                setUsers(data.topUsers)
            }catch(e){
                console.error("This is the error :",e)
                setError("something went wrong")
            }finally{
                setLoading(false)
            }
            }
            fetchData()
    },[religion,gender])
    if(loading) {
        return <div>Data loading ....  please wait</div>
    }
    if(error){
        return <div>Error: {error}</div>
    }
    return(
        <div className=" w-full h-72 bg-white ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Same communities</h3>
            <div className="grid grid-cols-3 pt-3 pl-4 pr-4">
            {users?.map((user:any)=> 
            <div key={user.id}
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user.name} age={user.age} common={user.religion}  />
            </div>
            )}
            </div> 
        </div>
    )
}
export function SameInterests({interests,gender}:
    {interests:string[],gender:Gender}){
        const [users,setUsers] = useState([null]);
        const [loading,setLoading] = useState(true);
        const [error,setError] = useState("");
        const selectedUser = useUserStore(state =>state.selectedUser)
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   
        const params = new URLSearchParams()
        interests.forEach(i => params.append("interests", i))
        params.append("gender", gender)


        useEffect(()=>{
            const fetchData  = async ()=>{
            try{
                const res = await fetch(`/api/discover/interest-search?${params.toString()}`,{
                    method:"GET",
                    headers:{"Content-Type":"application/json"},
                })
                if(!res.ok){
                    throw new Error(" Faild to fetch users data") 
                }
                const data = await res.json();
                setUsers(data.topUsers)
            }catch(e){
                console.error("This is the error :",e)
                setError("something went wrong")
            }finally{
                setLoading(false)
            }
            }
            fetchData()
    },[interests,gender])
    if(loading) {
        return <div>Data loading ....  please wait</div>
    }
    if(error){
        return <div>Error: {error}</div>
    }
    return(
        <div className=" w-full h-72 bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Same interests</h3>
            <div className="grid grid-cols-3 pt-3 pl-4 pr-4">
            {users?.map((user:any)=> 
            <div key={user.id}
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user.name} age={user.age} common={user.interests[0]}  />
            </div>
            )}
            </div> 
        </div>
    )
}