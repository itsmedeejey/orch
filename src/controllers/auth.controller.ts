import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { z } from 'zod';

const signupSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});


const signup = async (req: Request, res: Response) => {
  try {
    const {name, email, password} = signupSchema.parse(req.body);
    const user = await AuthService.signup (name, email, password);
    // Optionally create default workspace here and return workspace id
    return res.status(201).json({ id: user.id, email: user.email });
  } catch (err: any) {
    const message = err?.message ?? 'Signup failed';
    if (err?.code === 'P2002') { // prisma unique violation (email)
      return res.status(409).json({ error: 'Email already in use' });
    }
    return res.status(400).json({ error: message });
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.safeParse(req.body);
     if (!data.success) {
    return res.status(400).json({
      error: data.error.issues,
    });
  }
  const parsed = data.data;
    const token = await AuthService.login(parsed.email, parsed.password);
    return res.json({ token });
  } catch (err: any) {
    return res.status(401).json({ error: err?.message || 'Invalid credentials' });
  }
};

export default { signup, login };