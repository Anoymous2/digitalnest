import crypto from 'crypto'

export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end('Method not allowed');
  // parse body (next parses JSON; forms will be urlencoded -> but for simplicity we'll accept both)
  const body = req.body || {};
  const provider = body.provider || 'tap';
  const productId = body.productId;

  const productMap = {
    'ebook_1': { name: 'Passive Income Starter Guide', amount: 19 },
    'templates_1': { name: 'Marketing Templates Pack', amount: 29 },
    'mini_1': { name: 'Mini Productivity Course', amount: 9 }
  };
  const product = productMap[productId];
  if (!product) return res.status(400).json({ message: 'Unknown product' });

  if (provider === 'tap') {
    const TAP_SECRET = process.env.TAP_SECRET_KEY || '';
    if (!TAP_SECRET) return res.status(500).json({ message: 'Tap not configured' });
    try {
      const resp = await fetch('https://api.tap.company/v2/charges', {
        method: 'POST',
        headers: { Authorization: `Bearer ${TAP_SECRET}`, 'Content-Type':'application/json' },
        body: JSON.stringify({
          amount: product.amount,
          currency: 'USD',
          description: product.name,
          redirect: { url: `${process.env.BASE_URL || 'http://localhost:3000'}/thank-you` },
          metadata: { productId }
        })
      });
      const json = await resp.json();
      if (json && json.transaction && json.transaction.url) return res.status(200).json({ url: json.transaction.url });
      return res.status(500).json({ message: 'Tap error', detail: json });
    } catch (e) { console.error(e); return res.status(500).json({ message: e.message }); }
  }

  // 2Checkout fallback (simple redirect)
  if (provider === '2checkout') {
    const SELLER = process.env.TWOCHECKOUT_SELLER_ID || '';
    if (!SELLER) return res.status(500).json({ message: '2Checkout not configured' });
    const redirect = `https://2checkout.com/checkout/purchase?sid=${SELLER}&product=${encodeURIComponent(product.name)}&price=${product.amount}`;
    return res.status(200).json({ url: redirect });
  }

  res.status(400).json({ message: 'Bad provider' });
}
