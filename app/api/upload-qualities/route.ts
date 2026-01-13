import prisma from "@/lib/prisma";

export  async function POST(req:Request){
    try{
        const {userId,qualities} = await req.json()
        const response = await prisma.user.update({
            where:{id:userId},
            data:{qualities:qualities}
        })
        return Response.json({ success: true ,response});
    }
    catch(e){
        console.error("This is the Error: ",e)
        return Response.json({message:"summit the correct payload"})
    }
}