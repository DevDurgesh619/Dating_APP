import { getUser } from "@/lib/getUser"
import { ChatClient } from "../ChatClient"

type PROPS={
    params:{
        chatId:string
    }
}
export default async function ChatSection({params}:PROPS){
    const {chatId} = await params
    const user = await getUser()
    return (
        <ChatClient user = {user} chatId={chatId}/>
    )
}