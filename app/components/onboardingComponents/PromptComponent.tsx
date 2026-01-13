"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
//@ts-ignore
export default function PromptComponent({ prompts }) {
  return (
    <div className="p-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-lg">Prompts</h1>
        
      </div>
      <div className="space-y-2">
        {prompts.length>0 ? prompts.map((item:any, i:any) => (
        <div key={i} className="border rounded-2xl p-3 flex justify-between items-center">
          <div>
            <h1 className="font-bold">{item.question}</h1>
            <p className="text-sm text-gray-600">{item.answer}</p>
          </div>
          <Link href={"/profile/prompt"}>
            <ChevronRight/>
          </Link>
        </div>
      )) : <div  className="border rounded-2xl p-3 flex justify-between items-center"> 
           <Link href={"/profile/prompt"}>
            <h1 className="font-bold">Add Prompt</h1>
          </Link>
           <Link href={"/profile/prompt"}>
            <ChevronRight/>
          </Link>
        </div>}
      </div>
    </div>
  );
}
