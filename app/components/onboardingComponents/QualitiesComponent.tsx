"use client";

import { ChevronRight, CircleCheck } from "lucide-react";
import Link from "next/link";

export default function QualitiesComponent({
  qualities,
}: {
  qualities: string[];
}) {
  return (
    <div className="p-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-lg">Qualities</h1>
        <Link href="/profile/qualities">
          <ChevronRight />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-3 p-4">
        {qualities.map((q, i) => (
          <div
            key={i}
            className="flex justify-between rounded-xl p-2 bg-white"
          >
            {q}
            <CircleCheck />
          </div>
        ))}
      </div>
    </div>
  );
}
