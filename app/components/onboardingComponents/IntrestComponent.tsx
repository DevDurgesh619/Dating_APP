// IntrestsComponent.tsx
"use client";

import { ChevronRight, CircleCheck } from "lucide-react";
import Link from "next/link";

export default function IntrestsComponent({
  interests,
}: {
  interests: string[];
}) {
  console.log(interests)
  return (
    <div className="p-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-lg">Interests</h1>
        <Link href="/profile/interests">
          <ChevronRight />
        </Link>
      </div>

      <p className="text-sm text-gray-600">
        Get specific about the things you love
      </p>

      <div className="grid grid-cols-3 gap-3 p-4">
        {interests.map((item, i) => (
          <div
            key={i}
            className="flex justify-between rounded-xl p-2 bg-white"
          >
            {item}
            <CircleCheck />
          </div>
        ))}
      </div>
    </div>
  );
}
