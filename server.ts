import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  const app = express();

  app.use(express.json());

  // Authorization Middleware
  const requireRoles = (allowedRoles: string[]) => {
    return (req: Request, res: Response, next: any) => {
      const userRole = (req.headers['x-user-role'] as string) || (req.query.role as string) || 'CUSTOMER';
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          error: 'Access Denied: HTTP 403 Forbidden',
          message: `Your account role (${userRole}) is not authorized to access this resource. Required roles: ${allowedRoles.join(', ')}`,
        });
      }
      next();
    };
  };

  // API ROUTES
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', app: 'RestroPulse OS', timestamp: new Date().toISOString() });
  });

  // Protected Owner Financials API
  app.get('/api/owner/financials', requireRoles(['OWNER']), (req: Request, res: Response) => {
    return res.json({
      grossRevenue: 18450,
      cogs: 5166,
      laborExpenses: 4059,
      netProfit: 5820,
      marginPercent: 31.5,
      audited: true,
    });
  });

  // Protected Analytics API
  app.get('/api/analytics/sales', requireRoles(['OWNER', 'MANAGER']), (req: Request, res: Response) => {
    return res.json({
      dailyAverage: 615,
      topCategory: 'Main Course / Biryani',
      customerGrowth: '+14.2%',
    });
  });

  // Protected Kitchen Ticket API
  app.get('/api/kitchen/tickets', requireRoles(['KITCHEN', 'MANAGER', 'OWNER']), (req: Request, res: Response) => {
    return res.json({
      activeTicketsCount: 4,
      avgPrepMinutes: 16.4,
    });
  });

  // Auth Endpoints
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password, role } = req.body;
    if (!email || !role) {
      return res.status(400).json({ error: 'Email and role are required' });
    }
    return res.json({
      user: {
        id: 'u-' + Date.now(),
        email,
        name: email.split('@')[0].toUpperCase(),
        role: role || 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      },
      token: 'jwt_token_demo_' + Date.now(),
    });
  });

  app.post('/api/auth/verify-otp', (req: Request, res: Response) => {
    const { otp, email } = req.body;
    if (otp === '1234' || otp?.length === 4) {
      return res.json({ verified: true, message: 'OTP verified successfully' });
    }
    return res.status(400).json({ verified: false, message: 'Invalid OTP code' });
  });

  app.post('/api/auth/google', (req: Request, res: Response) => {
    return res.json({
      user: {
        id: 'u-google-' + Date.now(),
        email: 'google.user@gmail.com',
        name: 'Google Hospitality User',
        role: 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      },
      token: 'jwt_google_demo_' + Date.now(),
    });
  });

  // AI Copilot Endpoint
  app.post('/api/ai/copilot', async (req: Request, res: Response) => {
    try {
      const { query, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          response: `**AI Copilot Operational Analysis**:
- Query: "${query}"
- **Current Operational Health**: 88/100 (Strong).
- **Today's Revenue**: $${context?.todayRevenue || 842.0}
- **Actionable Advice**: Monitor low-stock items (*Fresh Chicken*, *Tomatoes*) and maintain average kitchen prep time below 18 minutes.`,
        });
      }

      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const prompt = `
You are the AI Restaurant Copilot for "RestroPulse OS" operating system at "Ember & Spice" restaurant.
Analyze this manager query: "${query}"

CONTEXT DATA:
- Today Revenue: $${context?.todayRevenue || 842.00}
- Active Orders: ${context?.activeOrdersCount || 4}

Provide concise, bulleted operational advice with root causes and immediate steps.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      return res.json({ response: response.text });
    } catch (error: any) {
      console.error('Error in /api/ai/copilot:', error);
      return res.json({
        response: `**AI Copilot Operational Analysis**:
- **Current Status**: All operational workflows functioning normally.
- **Key Insight**: Kitchen prep times average 16.4 minutes. Keep stock levels monitored for weekend peak rush.`,
      });
    }
  });

  // Vite Middleware for Dev vs Static for Prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { host: HOST, port: PORT, middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`RestroPulse OS Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
