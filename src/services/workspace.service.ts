import { workspaceRepo } from '../repositories/workspace.repo';
import { workspaceMemberRepo } from '../repositories/workspaceMember.repo';
import { signJwt } from '../utils/jwt.util';

export const workspaceService = {
  async createWorkspace(input: { name: string; ownerId: string }) {
    const { name, ownerId } = input;
    const existing = await workspaceRepo.findByNameForUser(ownerId, name);

    if (existing) {
      throw new Error('Workspace name already exists for this user');
    }
    // 1. Create the workspace
    const workspace = await workspaceRepo.create({ name });

    const userId = ownerId;
    const workspaceId = workspace.id;

    // 2. Create the workspace membership for the owner
    await workspaceMemberRepo.create({
      userId,
      workspaceId,
    });

    // 3. Create a JWT that includes workspace context
    const token = signJwt({
      userId,
      workspaceId
    });

    // 4. Return both
    return { workspace, token };
  },
};

