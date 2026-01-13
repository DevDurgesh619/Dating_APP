import prisma from "@/lib/prisma";
import { Gender, Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const interestsArray = searchParams.getAll("interests");

    if (interestsArray.length === 0) {
      return NextResponse.json({ topUsers: [] });
    }

    const gender = searchParams.get("gender");

    let searchGender: string | null = null;
    if (gender === "MALE") searchGender = "FEMALE";
    else if (gender === "FEMALE") searchGender = "MALE";
/*
    const topUsers = await prisma.$queryRaw<
  Array<{
    id: string;
    name: string;
    age: number;
    interests: string[];
    photos: string[];
    matchCount: number;
  }>
>(Prisma.sql`
  SELECT
    u.id,
    u.name,
    u.age,
    u.interests,
    COALESCE(array_agg(p.url), ARRAY[]::text[]) AS photos,
    (
      SELECT COUNT(*)
      FROM unnest(u.interests) i
      WHERE i = ANY(ARRAY[${Prisma.join(interests)}]::text[])
    )::int AS "matchCount"
  FROM "user" u
  LEFT JOIN "Photo" p ON u.id = p."userId"
  WHERE u.interests && ARRAY[${Prisma.join(interests)}]::text[]
  ${searchGender ? Prisma.sql`AND u."gender" =${searchGender}::"Gender"` : Prisma.empty}
  GROUP BY u.id, u.name, u.age, u.interests
  ORDER BY "matchCount" DESC, u.id ASC
  LIMIT 4
`);
*/
const users = await prisma.user.findMany({
    include:{
        photos:true
    },
    where:{
        gender:searchGender as Gender,
        interests:{
            hasSome:interestsArray
        }
    },
    take:20
})
const interestSet = new Set(interestsArray)
const topUsers = users.map((user)=>({
 ...user,
 totlalMatches:user.interests.filter((item)=> interestSet.has(item)).length
}))
.sort((a,b)=>b.totlalMatches-a.totlalMatches)
.slice(0,4)
    return NextResponse.json({topUsers});
  } catch (e) {
    console.error("This is the error:", e);
    return NextResponse.json({ message: "failed to fetch data" }, { status: 500 });
  }
}
