import { Workspace, WorkspaceRole } from '../../prisma/generated/browser';
import {prisma} from '../db/client';

export const workspaceMemberRepo= {
  async create(data: {userId: string, workspaceId:string ,role?: WorkspaceRole}) {
    return prisma.workspaceMember.create({
      data: {
        userId:data.userId,
        workspaceId: data.workspaceId,  
        role: data.role,
  }});  
  },

  async findById(id: string) {
    return prisma.workspaceMember.findUnique({ where: { id } });
  }
};