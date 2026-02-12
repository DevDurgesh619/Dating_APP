
"use client"
import { Cigarette, CircleCheck, Cross, Dumbbell, GraduationCap, GraduationCapIcon, LocationEdit, Mars, Ruler, Search, Smile, Star, Wine } from "lucide-react";
import { useUserIndexStore } from "../ZustandStore/store";

export function PeopleModel({ model, onClose, user, prompts, Photos,activeUser }: any) {
    const setUserIndex = useUserIndexStore((state)=>state.setUserIndex)
    const userIndex = useUserIndexStore((state)=>state.userIndex)
    async function handleRejectClick(){
        try {
            const RejectFromId = activeUser.id
            const RejectToId = user.id
            const res = await fetch("/api/peoples",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({
                    RejectFromId,
                    RejectToId
                })
            })
            if(res.ok){
                setUserIndex((userIndex))
            }
        }catch(e){
            console.error("This is the error from fe: ",e)
        }
    }
    async function handleLikedClick() {
         try {
            const fromUserId = activeUser.id
            const toUserId = user.id
            const res = await fetch("/api/save-my-likes",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({
                    fromUserId,
                    toUserId
                })
            })
            if(res.ok){
                setUserIndex((userIndex))
            }
        }catch(e){
            console.error("This is the error from fe: ",e)
        }
    }
  return (
    <div
      className="
        bg-white 
        border 
        rounded-2xl 
        sm:h-screen 
        sm:w-3xl 
        h-[90vh] 
        w-full 
        sm:ml-[6px]
        overflow-y-auto
        
      "
    >
      {/* Close button */}
      <div className="flex justify-between p-2">
         <button className="w-36 h-8 rounded-xl bg-black text-white hover:bg-gray-700 hover:cursor-pointer"
            onClick={handleLikedClick} >Like</button>
        <button
          onClick={handleRejectClick}
          className="bg-white/80 backdrop-blur rounded-full p-2 hover:bg-gray-100"
        >
          <Cross />
        </button>
      </div>

      {/* IMAGE SECTION (fixed height) */}
     

      <div className="relative h-full w-full flex items-center justify-center ">
        <img
          src={Photos?.[0]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-YHSniSWDLZFI1GUKC1qZ5Czpuu4DKmYT-1765718551591.png"}
          alt="profile"
          className="h-full w-[95%] object-cover rounded-2xl"
        />

        {/* Overlays */}
        <h1 className="absolute bottom-20 left-6 text-white font-bold text-lg">
          {user?.name || "Name"}, {user?.age || 21}{ <CircleCheck size={20} color="white" />}
        </h1>

        <div className="absolute bottom-14 left-6 flex items-center gap-2 text-white text-sm">
          <GraduationCap size={18} />
          <span>{user?.work || "Work"}</span>
        </div>
      </div>
     

      {/* SCROLLABLE CONTENT */}
    <div className="flex-1  p-4 space-y-6">
        {/* ABOUT ME */}
        <div className="w-auto h-auto bg-white rounded-lg shadow-md p-4">
            <div>
                <h2 className="text-lg font-bold mb-2">My bio</h2>
                <p className="text-gray-700 text-sm leading-relaxed">
                    {user?.bio || "Tell people a little about yourself ✨"}
                </p>
            </div>
        </div>
         <div  className="w-auto h-auto bg-white rounded-lg shadow-md p-4">
            <h2 className="text-lg font-bold mb-2">About me</h2>
            <div className="space-y-3 grid grid-cols-3 grid-rows-2  gap-2 justify-around">
                <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Ruler/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.height} cm`}</h3>
                </div>
                <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Dumbbell/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.exercise}`}</h3>
                </div>
                 <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <GraduationCapIcon/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.educationLevel}`}</h3>
                </div>
                 <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Wine/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.drinking} cm`}</h3>
                </div>
                <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Mars/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.gender}`}</h3>
                </div>
                 <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Star/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.starSign}`}</h3>
                </div>
                <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Smile/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.religion}`}</h3>
                </div>
                 <div className="flex justify-around items-center gap-4 shadow rounded-lg  bg-gray-50 w-auto h-auto">
                    <Cigarette/>
                    <h3 className="font-semibold  text-gray-700 text-sm p-1">{`${user?.smoking}`}</h3>
                </div>

          </div>
        </div>
        <div  className="w-auto h-auto bg-white rounded-lg shadow-md p-4">
            <h2 className="text-lg font-bold mb-2">My Intrests</h2>
                {user?.interests?.length > 0 && (
            <div className="space-y-3 flex justify-around">
                    {user.interests.map((p: any, i: number) => (
            <div
                key={i}
                
              >
                <h3 className="font-semibold rounded-lg shadow bg-gray-50 w-auto h-auto text-gray-700 text-sm p-1">{p}</h3>
              </div>
            ))}
          </div>
        )}
        </div>
        <div  className="w-auto h-auto bg-white rounded-lg shadow-md p-4">
            <h2 className="text-lg font-bold mb-2">I'm loooking for</h2>
                {user?.qualities?.length > 0 && (
            <div className="space-y-3 flex justify-around">
                    {user.qualities?.map((p: any, i: number) => (
            <div
                key={i}
                
                >
                    <h3 className="font-semibold rounded-lg shadow bg-gray-50 w-auto h-auto text-gray-700 text-sm p-1">{p}</h3>
                </div>
                ))}
            </div>
            )}
            <div className="flex gap-2  font-semibold rounded-lg shadow bg-gray-50 w-36 h-auto text-gray-700 text-sm p-1">
                <Search/>
                <h3>{user?.lookingFor}</h3>
            </div>
             <div className=" h-full mt-5 w-ful flex items-center justify-center">
                <img
                src={Photos?.[1]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-IBC4iuVEGQBY6ZJ0uudDiHuYketTzSVZ-1767957865562.jpeg"}
                alt="profile"
                className="h-full w-[95%] object-cover rounded-2xl"
                />
            </div>
        {prompts?.length > 0 && (
              <div
                className="shadow-sm rounded-xl p-3 mt-5 bg-gray-50"
              >
                <h3 className="font-semibold text-sm">{prompts?.[0]?.question}</h3>
                <p className="text-gray-700 text-sm mt-1">{prompts?.[0]?.answer}</p>
              </div>
        )}
        <div className=" h-full mt-5 w-ful flex items-center justify-center">
                <img
                src={Photos?.[2]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-IBC4iuVEGQBY6ZJ0uudDiHuYketTzSVZ-1767957865562.jpeg"}
                alt="profile"
                className="h-full w-[95%] object-cover rounded-2xl"
                />
        </div>
        {prompts?.length > 0 && (
              <div
                className="shadow-sm rounded-xl mt-5 p-3 bg-gray-50"
              >
                <h3 className="font-semibold text-sm">{prompts?.[1]?.question}</h3>
                <p className="text-gray-700 text-sm mt-1">{prompts?.[1]?.answer}</p>
              </div>
        )}
         <div className=" h-full mt-5 w-ful flex items-center justify-center">
                <img
                src={Photos?.[3]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-IBC4iuVEGQBY6ZJ0uudDiHuYketTzSVZ-1767957865562.jpeg"}
                alt="profile"
                className="h-full w-[95%] object-cover rounded-2xl"
                />
        </div>
        {prompts?.length > 0 && (
              <div
                className="shadow-sm rounded-xl mt-5 p-3 bg-gray-50"
              >
                <h3 className="font-semibold text-sm">{prompts?.[2]?.question}</h3>
                <p className="text-gray-700 text-sm mt-1">{prompts?.[2]?.answer}</p>
              </div>
        )}
         <div className=" h-full mt-5 w-ful flex items-center justify-center">
                <img
                src={Photos?.[4]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-IBC4iuVEGQBY6ZJ0uudDiHuYketTzSVZ-1767957865562.jpeg"}
                alt="profile"
                className="h-full w-[95%] object-cover rounded-2xl"
                />
        </div>
          <div  className="w-auto h-auto bg-gray-50 rounded-lg mt-5 shadow-md p-4">
            <h2 className="text-lg font-bold mb-2">Languages i speak </h2>
                {user?.languages?.length > 0 && (
            <div className="space-y-3 flex justify-around ">
                    {user?.languages?.map((p: any, i: number) => (
            <div
                key={i}
                
              >
                <h3 className="font-semibold rounded-lg shadow  bg-white  w-auto h-auto text-gray-700 text-sm p-1">{p}</h3>
              </div>
            ))}
          </div>
        )}
        </div>
         <div className=" h-full mt-5 w-ful flex items-center justify-center">
                <img
                src={Photos?.[5]?.url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-IBC4iuVEGQBY6ZJ0uudDiHuYketTzSVZ-1767957865562.jpeg"}
                alt="profile"
                className="h-full w-[95%] object-cover rounded-2xl"
                />
        </div>
        <div className="flex justify-center items-center">
                <div  className=" flex items-center justify-around bg-gray-50 rounded-lg shadow-md w-36 mt-5 h-12">
                    Location:
                    <LocationEdit/>
                    <h2 className="font-semibold text-gray-700 text-md">{user?.location}</h2>
                </div>
        </div>
    </div>
    
      </div>
    </div>
  );
}
