import { CircleCheck, Heart } from "lucide-react"

type LIKE_CARD_TYPE ={
    name?:string,
    age?:number,
    common?:any,
    url?:string,
}

export function LikeCard({ name, age, url }: LIKE_CARD_TYPE) {
  return (
    <div>

      {/* ================= MOBILE LAYOUT ================= */}
      <div className="flex items-center justify-between p-3 sm:hidden">
        <div className="flex items-center gap-3">
          <img
            src={url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-cMKKgEUeQfOuNYrEy3imjpHroMpHIPYx-1765763067027.jpeg"}
            alt="profile"
            className="h-16 w-16 rounded-full object-cover"
          />
          <div className="font-semibold text-sm">
            {name}, {age}
          </div>
        </div>

      
      </div>

      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden sm:flex sm:flex-col sm:items-center ">
      <div className="hidden sm:flex sm:justify-center sm:pt-2">
        <div className="relative">
          <img
            src={url || "https://pub-b00d7fa077ac471aad5c8064111866bf.r2.dev/user-cMKKgEUeQfOuNYrEy3imjpHroMpHIPYx-1765763067027.jpeg"}
            alt="profile"
            className="h-44 w-40 object-cover rounded-2xl"
          />

          <div className="absolute bottom-2 left-2 font-semibold text-sm flex items-center gap-2">
            {name?.charAt(0).toUpperCase()}, {age}
            <Heart size={18} color="red" className="hover:size-5"/>
          </div>
        </div>
      </div>
         
      </div>
    </div>
  )
}
