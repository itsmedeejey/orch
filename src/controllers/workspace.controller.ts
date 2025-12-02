
import { Request, Response } from 'express';
import { z } from 'zod';
import { workspaceService } from '../services/workspace.service';

const workspaceSchema = z.object({
  name: z.string(),
});

const createWorkspace = async (req: Request, res: Response) => {
  try {
    const { name } = workspaceSchema.parse(req.body);

    const user = (req as any).user; 
    if (!user?.id) {
      return res.status(401).json({ error: 'Unauthorized n' });
    }

    const { workspace, token } = await workspaceService.createWorkspace({
      name,
      ownerId: user.id,
    });

    return res.status(201).json({
      id: workspace.id,
      name: workspace.name,
      token,
    });
  } catch (err: any) {
    const message = err?.message ?? 'workspace creation failed';
    return res.status(400).json({ error: message });
  }
};

export default createWorkspace;
