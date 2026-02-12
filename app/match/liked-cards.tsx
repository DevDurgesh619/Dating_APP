import { useState, useEffect } from "react";
import { useUserStore } from "../ZustandStore/store";
import { LikeCard } from "../components/like-card";
import { socket } from "../socket/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";

type DisBtn ={
    id:boolean
}

export function LikedCards({user}:{user:any}){

        const [cardStatus, setCardStatus] = useState<Record<string, "idle" | "liking" | "matched">>({});
        const setSelectedUser = useUserStore(state => state.setSelectedUser)   
         const queryClient = useQueryClient();
        // ✅ React Query fetch
        const { data, isLoading, isError, error } = useQuery({
            queryKey: ["receivedLikes", user.id],
            queryFn: async () => {
                const res = await fetch(`/api/save-my-likes?user=${user.id}`);
                if (!res.ok) throw new Error("Failed to fetch users data");
                return res.json();
            },
        });

        const users = data?.users || [];
    useEffect(() => {
        socket.connect();

        socket.emit("join_user", { userId: user.id });

        socket.on("match_created", ({ userId }) => {
            setCardStatus(prev => ({
            ...prev,
            [userId]: "matched",
            }));
            queryClient.invalidateQueries({ queryKey: ["receivedLikes", user.id] });

        });

        return () => {
            socket.off("match_created");
            socket.disconnect();
        };
    }, [user.id]);

     async function handleClick(userId:any){
        try{
            setCardStatus(prevState=> ({
                ...prevState,
                [userId]:"liking"
            }))
            socket.emit("like_user", {
            fromUserId:user.id,
            toUserId:userId
            })
        }
        catch(e){
            console.error("This is the Error: ",e)
             setCardStatus(prevState=> ({
                ...prevState,
                [userId]:"liking"
            }))
        }
    }

    if(isLoading) {
        return <div>Data loading ....  please wait</div>
    }
    if(isError){
        return <div>Error: {(error as Error).message}</div>
    }

    return(
        <div className=" w-full h-auto bg-gray-200 ">
            <h3 className="text-black font-medium text-lg pl-4 pt-2">People liked you</h3>
            <div className="sm:grid sm:grid-cols-3 grid grid-cols-1 pt-3 pl-4 pr-4">
            {users.map((u: any) => {
            const status = cardStatus[u.id] ?? "idle";

  return (
    <div key={u.id} className="space-y-2 mb-2">
      <div className="w-full sm:w-48 sm:h-[225px] bg-sky-100 rounded-xl sm:flex sm:flex-col flex flex-row items-center justify-between">

        {status === "matched" ? (
          <div className="flex flex-col items-center justify-center h-full w-full">
            <p className="text-green-700 font-semibold text-lg">
              🎉 It's a Match!
            </p>
          </div>
        ) : (
          <>
            <div onClick={() => setSelectedUser(u)}>
              <LikeCard
                name={u.name}
                age={u.age}
                url={u.photos?.[0]?.url}
              />
            </div>

            <button
              onClick={() => handleClick(u.id)}
              disabled={status === "liking"}
              className="bg-sky-700 text-white text-sm px-2 py-1 rounded-xl mb-2 mr-2"
            >
              {status === "liking" ? "Matching..." : "Like"}
            </button>
          </>
        )}

      </div>
    </div>
  );
})}

            </div> 
        </div>
    )
}
