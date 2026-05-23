import { prisma } from "../config/database";
import { getSocketServer } from "../config/socket";
import { logger } from "../utils/logger";

export interface CreateNotificationInput {
  userId: string;
  type: string;
  title: string;
  message: string;
  actionUrl?: string;
}

export async function createNotification(
  input: CreateNotificationInput
): Promise<void> {
  const notification = await prisma.notification.create({
    data: {
      userId: input.userId,
      type: input.type,
      title: input.title,
      message: input.message,
      actionUrl: input.actionUrl,
    },
  });

  const io = getSocketServer();
  if (io) {
    io.to(`user:${input.userId}`).emit("notification:new", notification);
  }

  logger.info("Notification created", {
    userId: input.userId,
    type: input.type,
  });
}

export async function getUnreadCount(userId: string): Promise<number> {
  return prisma.notification.count({
    where: { userId, isRead: false },
  });
}

export async function markAsRead(notificationId: string): Promise<void> {
  await prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true },
  });
}

export async function markAllAsRead(userId: string): Promise<void> {
  await prisma.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true },
  });
}
