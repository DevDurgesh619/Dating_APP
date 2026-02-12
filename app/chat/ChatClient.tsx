"use client"

import { ChevronLeft, EllipsisVertical } from "lucide-react"
import { useEffect, useRef } from "react"
import { socket } from "../socket/client"
import { useQuery, useQueryClient } from "@tanstack/react-query"

export function ChatClient({ user, chatId }: { user: any, chatId: any }) {

    const queryClient = useQueryClient()
    const InputRef = useRef<HTMLInputElement>(null)

    const { data, isFetching, isLoading } = useQuery({
  queryKey: ["chatData", user.id, chatId],
  queryFn: async () => {
    const res = await fetch(`/api/chat?user=${user.id}&chatId=${chatId}`)
    if (!res.ok) throw new Error("Failed")
    return res.json()
  },
  staleTime: 1000 * 60 * 5,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
})


    const profile = data?.user
    const messages = data?.messages || []

    // realtime socket
    useEffect(() => {
        socket.connect()
        socket.emit("join_user", { userId: user.id })
        socket.emit("join_chat", { chatId })

      socket.on("message", (message) => {
  queryClient.setQueryData(
    ["chatData", user.id, chatId],
    (oldData: any) => {
      if (!oldData) return oldData

      const exists = oldData.messages.some(
        (m: any) =>
          (message.clientId && m.clientId === message.clientId) ||
          (message.id && m.id === message.id)
      )

      if (exists) return oldData   // prevent duplicate

      return {
        ...oldData,
        messages: [...oldData.messages, message],
      }
    }
  )
})



        return () => {
            socket.off("message")
            socket.disconnect()
        }
    }, [user.id, chatId, queryClient])

    // optimistic send
    async function handleSendMessage() {
        const text = InputRef.current?.value
        if (!text || text.trim() === "") return

        InputRef.current!.value = ""

        const clientId = "temp-" + Date.now()

        const optimisticMessage = {
            id: clientId,
            clientId,
            text,
            sendFrom: user.id,
        }

        // optimistic UI update
        queryClient.setQueryData(
            ["chatData", user.id, chatId],
            (oldData: any) => ({
                ...oldData,
                messages: [...(oldData?.messages || []), optimisticMessage],
            })
        )

        socket.emit("message_sent", {
            text,
            chatId,
            toUserId: profile.id,
            fromUserId: user.id,
            clientId
        })
    }

    if (isLoading && !data) {
  return <div>Loading chats....</div>
}


    return (
        <div className="border flex flex-col rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto ml-[6px] ">

            <div className="p-2 bg-white flex justify-between items-center w-full">
                <div className="flex items-center ">
                    <ChevronLeft className="mr-2" />
                    <img
                        src={profile?.photos[0]?.url}
                        alt="profile-pic"
                        className="rounded-full object-cover mr-2"
                        style={{ width: '50px', height: '50px' }}
                    />
                    {profile?.name}
                </div>
                <EllipsisVertical />
            </div>

            <div className="p-3 overflow-y-auto flex-1">
                {messages.map((message: any) => {
                    const isMe = message.sendFrom === user.id

                    return (
                        <div
                            key={message.id}
                            className={`flex ${isMe ? "justify-end" : "justify-start"} mb-2`}
                        >
                            <div
                                className={`px-3 py-2 rounded-lg max-w-[70%] ${
                                    isMe ? "bg-yellow-300" : "bg-gray-100"
                                }`}
                            >
                                {message.text}
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="p-2 bg-white rounded-xl">
                <div className="flex items-center gap-2 w-full">
                    <input
                        ref={InputRef}
                        type="text"
                        className="flex-1 p-2 rounded-xl border bg-gray-200"
                        placeholder="Type a message..."
                    />

                    <button
                        className="px-4 py-2 rounded-xl bg-blue-500 text-white"
                        onClick={handleSendMessage}
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    )
}
