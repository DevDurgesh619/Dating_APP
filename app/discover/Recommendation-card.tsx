"use client"

import { Gender, LookingFor, Religion } from "@prisma/client"
import { DiscoverCard } from "../components/discover-card";
import { useUserStore } from "../ZustandStore/store";
import { useQuery } from "@tanstack/react-query";

export function SamePrefrence({lookingFor,gender}:
    {lookingFor:LookingFor,gender:Gender}){
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   

       const { data, isLoading, isError, error } = useQuery({
        queryKey: ["discoverUsers", lookingFor, gender],
        queryFn: async () => {
          const res = await fetch(
            `/api/discover/prefrence-search?lookingFor=${lookingFor}&gender=${gender}`
          );
          if (!res.ok) throw new Error("Failed to fetch users");
          return res.json();
        },
       });

const users = data?.topUsers || [];
if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error: {(error as Error).message}</div>;

    return(
        <div className=" w-full h-auto bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Similar prefrences</h3>
            <div className="sm:grid sm:grid-cols-3 grid grid-cols-2 pt-3 pl-4 pr-4">
            {users?.map((user:any)=> 
            <div key={user.id}  className="space-y-2 mb-2 "
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user.name} age={user.age} common={user.lookingFor} url={user.photos?.[0]?.url} />
            </div>
            )}
            </div> 
        </div>
    )
}

export function SameReligion({religion,gender}:
    {religion:Religion,gender:Gender}){
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   

const { data, isLoading, isError, error } = useQuery({
  queryKey: ["religionUsers", religion, gender],
  queryFn: async () => {
    const res = await fetch(
      `/api/discover/religion-search?religion=${religion}&gender=${gender}`
    );
    if (!res.ok) throw new Error("Failed to fetch users data");
    return res.json();
  },
  enabled: !!religion && !!gender,
});

const users = data?.topUsers || [];
if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error: {(error as Error).message}</div>;

    return(
        <div className=" w-full h-auto bg-white ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Same communities</h3>
            <div className="sm:grid sm:grid-cols-3 pt-3 pl-4 pr-4 grid grid-cols-2 ">
            {users?.map((user:any)=> 
            <div key={user.id} className="space-y-2 mb-2 "
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user?.name} age={user?.age} common={user?.religion} />
            </div>
            )}
            </div> 
        </div>
    )
}

export function SameInterests({interests,gender}:
    {interests:string[],gender:Gender}){

        const setSelectedUser = useUserStore(state => state.setSelectedUser)   

        const { data, isLoading, isError, error } = useQuery({
            queryKey: ["interestUsers", interests, gender],
            queryFn: async () => {
                const params = new URLSearchParams()
                interests.forEach(i => params.append("interests", i))
                params.append("gender", gender)

                const res = await fetch(`/api/discover/interest-search?${params.toString()}`)
                if (!res.ok) throw new Error("Failed to fetch users data")
                return res.json()
            },
            enabled: interests.length > 0 && !!gender
        });

        const users = data?.topUsers || [];

        if (isLoading) return <div>Loading...</div>
        if (isError) return <div>Error: {(error as Error).message}</div>

    return(
        <div className=" w-full h-auto bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">Same interests</h3>
            <div className="sm:grid sm:grid-cols-3  grid grid-cols-2 pt-3 pl-4 pr-4">
            {users?.map((user:any)=> 
            <div key={user.id} className="space-y-2 mb-2"
            onClick={()=> setSelectedUser(user)}>
                    <DiscoverCard name={user.name} age={user.age} common={user.interests?.[0]} />
            </div>
            )}
            </div> 
        </div>
    )
}
