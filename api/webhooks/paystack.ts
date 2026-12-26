import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';
import { db } from '../_utils/firebase.js';

const PRO_PRICE_MINOR = 1500000; // ₦15,000 in kobo
const PRO_CURRENCY = 'NGN';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return res.status(500).send("Server configuration error");

  const chunks: Buffer[] = [];
  req.on('data', (chunk) => chunks.push(chunk));
  req.on('end', async () => {
    const rawBody = Buffer.concat(chunks);
    const hash = Buffer.from(crypto.createHmac('sha512', secret).update(rawBody).digest('hex'));
    const sent = Buffer.from(String(req.headers['x-paystack-signature'] || ''));
    if (hash.length !== sent.length || !crypto.timingSafeEqual(hash, sent)) {
      return res.status(401).send("Invalid signature");
    }

    try {
      const event = JSON.parse(rawBody.toString('utf8'));
      
      if (event.event === 'charge.success') {
        const userId = event.data.metadata?.userId;
        // Only the full Pro price unlocks Pro (matches paystackConfig in src/App.tsx: ₦15,000).
        const paidInFull = event.data.amount === PRO_PRICE_MINOR && event.data.currency === PRO_CURRENCY;
        if (userId && !paidInFull) console.warn(`Payment ${event.data.reference} for ${userId} is not the Pro price; not upgrading`);
        if (userId && paidInFull) {
          await db.collection('users').doc(userId).update({
            isPro: true
          });
          console.log(`Successfully upgraded user ${userId} to Pro via Vercel Webhook`);
        }
      }

      res.status(200).send("Webhook received");
    } catch (error) {
      console.error(error);
      res.status(500).send("Database error");
    }
  });
}
