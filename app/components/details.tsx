"use client"

import { auth } from "@/lib/auth";
import { useState } from "react"
import axios from "axios"
import {  UpdateOnboarding } from "../profile/action";
export default function updateOnboarding(){
    const [fullName,setFullName] = useState("")
    const [ gender,setGender] = useState("")
    const [preference,setPreference] = useState("")
    const [age,setAge] = useState("")
    const [bio,setBio]= useState("")
    const [ageRange,setAgeRange] = useState("")
    const [location,setLocation] = useState("")
    const [intrests,setIntrest] = useState("")
    const [loading,setLoading] = useState(false)
   
    function handleGender(selected:any){
      setGender((prev)=>
        prev === selected ? "" : selected
      )
    }
    async function  handleNext(){
        setLoading(true)
       await UpdateOnboarding({gender,preference})
       setLoading(false)
       console.log("btn clicked")
    }
    return(
        <div>
           Select your gender
              <button onClick={()=>handleGender("Male")} className={ gender=="Male" ? "bg-black text-white border p-3 rounded w-48": "bg-white text-black border p-3 rounded w-48"}>
                male
              </button>
               <button onClick={()=>handleGender("Female")} className={ gender=="Female" ? "bg-black text-white border p-3 rounded w-48": "bg-white text-black border p-3 rounded w-48"}>
                female
              </button>
              <label className="block font-medium mt-4">
        Who are you interested in?
      </label>
      <select
        value={preference}
        onChange={(e) => setPreference(e.target.value)}
        className="border p-3 rounded w-full"
      >
        <option value="">Choose...</option>
        <option value="male">Men</option>
        <option value="female">Women</option>
        <option value="any">Everyone</option>
      </select>
             <button
                disabled={!preference || loading}
                onClick={handleNext}
                className="w-full mt-6 bg-indigo-600 text-white p-3 rounded"
            >
                {loading ? "Saving..." : "Next"}
            </button>
        </div>
    )
}
