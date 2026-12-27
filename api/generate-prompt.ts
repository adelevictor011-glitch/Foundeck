import type { VercelRequest, VercelResponse } from '@vercel/node';
import admin from 'firebase-admin';
import { db } from './_utils/firebase.js';
import { buildPrompt, checkAccess, isAdminEmail, type PromptOption, type PromptRequest } from '../lib/prompt.js';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

// Never trust the page: rebuild a clean request from whatever was sent.
function parseRequest(body: any): PromptRequest {
  const selectedIds = Array.isArray(body?.selectedIds)
    ? [...new Set(body.selectedIds.filter((id: unknown) => typeof id === 'string').map((id: string) => id.slice(0, 100)))].slice(0, 200) as string[]
    : [];
  const customOptions: Record<string, PromptOption[]> = {};
  if (body?.customOptions && typeof body.customOptions === 'object') {
    for (const [cat, opts] of Object.entries(body.customOptions).slice(0, 20)) {
      if (!Array.isArray(opts)) continue;
      customOptions[cat.slice(0, 50)] = opts
        .filter((o: any) => o && typeof o.id === 'string' && typeof o.label === 'string')
        .slice(0, 50)
        .map((o: any) => ({ id: o.id.slice(0, 100), label: o.label.slice(0, 300) }));
    }
  }
  return {
    niche: str(body?.niche, 500),
    audience: str(body?.audience, 500),
    selectedIds,
    customOptions,
    promptStyle: str(body?.promptStyle, 20),
    generationMode: str(body?.generationMode, 20),
  };
}

async function isProUser(authHeader: string | undefined): Promise<boolean> {
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (!token) return false;
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    if (decoded.email_verified && (await isAdminEmail(decoded.email))) return true;
    const snap = await db.collection('users').doc(decoded.uid).get();
    return snap.data()?.isPro === true;
  } catch {
    return false; // bad or expired token: treat as free tier
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const request = parseRequest(req.body);
  const isPro = await isProUser(req.headers.authorization);
  const denied = checkAccess(request, isPro);
  if (denied) return res.status(403).json({ error: denied });
  return res.status(200).json({ prompt: buildPrompt(request) });
}
