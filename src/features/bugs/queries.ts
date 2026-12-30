import { prisma } from "@/lib/prisma";

export function getBugs() {
  return prisma.bug.findMany({
    select: { id: true, title: true, severity: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
}
export function getBug(id: string) {
  return prisma.bug.findUnique({ where: { id } });
}