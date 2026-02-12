import { Server } from "socket.io";
import http from "http";
import { PrismaClient } from "@prisma/client";

const server = http.createServer();
const prisma = new PrismaClient();

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
  },
});

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // join personal room
  socket.on("join_user", ({ userId }) => {
    socket.join(`user:${userId}`);
    console.log(`👤 User ${userId} joined room`);
  });

  // join chat room (IMPORTANT)
  socket.on("join_chat", ({ chatId }) => {
    socket.join(`chat:${chatId}`);
    console.log(`💬 Joined chat room ${chatId}`);
  });

  // =========================
  // LIKE SYSTEM
  // =========================
  socket.on("like_user", async ({ fromUserId, toUserId }) => {
    await prisma.likes.upsert({
      where: { fromUserId_toUserId: { fromUserId, toUserId } },
      update: {},
      create: { fromUserId, toUserId },
    });

    const reverseLike = await prisma.likes.findUnique({
      where: {
        fromUserId_toUserId: {
          fromUserId: toUserId,
          toUserId: fromUserId,
        },
      },
    });

    if (!reverseLike) return;

    const [user1Id, user2Id] =
      fromUserId > toUserId
        ? [fromUserId, toUserId]
        : [toUserId, fromUserId];

    const alreadyMatched = await prisma.match.findUnique({
      where: { user1Id_user2Id: { user1Id, user2Id } },
    });

    if (alreadyMatched) return;

    await prisma.match.create({
      data: { user1Id, user2Id },
    });

    const chat = await prisma.chat.create({
      data: { user1Id, user2Id },
    });

    io.to(`user:${fromUserId}`).emit("match_created", {
      userId: toUserId,
      chatId: chat.id,
    });

    io.to(`user:${toUserId}`).emit("match_created", {
      userId: fromUserId,
      chatId: chat.id,
    });
  });

  // =========================
  // MESSAGE SYSTEM (FIXED)
  // =========================
  socket.on(
    "message_sent",
    async ({ text, chatId, fromUserId, toUserId, clientId }) => {
      const saved = await prisma.message.create({
        data: {
          text,
          chatId,
          sendFrom: fromUserId,
        },
      });

      // attach clientId so sender optimistic update can replace
      const message = {
        ...saved,
        clientId,
      };

      // emit to chat room (single emit)
      io.to(`chat:${chatId}`).emit("message", message);
    }
  );

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(3001, () => {
  console.log("🚀 Socket server running on port 3001");
});
