import { CircleCheck, Heart } from "lucide-react"

type DISCOVER_CARD_TYPE ={
    name?:string,
    age?:number,
    common?:any,
    url?:string,
}
export function DiscoverCard({name,age,common,url,}:DISCOVER_CARD_TYPE){
    console.log(url)
    return(             
            <div className="w-48 h-[225px] border-sky-200 drop-shadow-lg bg-sky-100 rounded-lg flex justify-center  pt-2">
                <div>

                <div className="relative">
                    <img
                    
                    src={`${url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-cMKKgEUeQfOuNYrEy3imjpHroMpHIPYx-1765763067027.jpeg"}`}
                    alt="profile"
                    className="h-44 w-40 object-cover rounded-2xl"
                    />

                    {/* Preferences overlay */}
                    <div className="absolute bottom-2 left-0  text-black font-semibold text-[14px] px-3 py-1">
                    {name?.charAt(0).toUpperCase()},{age}
                    <div className="absolute bottom-1 left-33  font-medium text-sm ">
                        <Heart color="gray" size={20}/>
                    </div>
                    </div>
                    <div className="absolute bottom-14 left-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full ">
                    {common}
                    </div>
                </div>
                </div>
            </div>      
                
    )
}