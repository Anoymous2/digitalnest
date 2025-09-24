import nodemailer from 'nodemailer'
import crypto from 'crypto'

const DOWNLOAD_SECRET = process.env.DOWNLOAD_SECRET || 'change_this_secret';

function sign(filename, expiresAt){
  const payload = `${filename}|${expiresAt}`;
  const sig = crypto.createHmac('sha256', DOWNLOAD_SECRET).update(payload).digest('hex');
  return Buffer.from(`${filename}|${expiresAt}|${sig}`).toString('base64');
}

export default async function handler(req,res){
  if (req.method!=='POST') return res.status(405).end('Method not allowed');
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ message: 'Email required' });
  const host = process.env.BASE_URL || 'http://localhost:3000';
  const files = ['/secure-downloads/Passive-Income-Guide.pdf','/secure-downloads/Marketing-Templates.zip','/secure-downloads/Mini-Course.pdf'];
  const expires = Date.now() + 24*60*60*1000;
  const links = files.map(f => `${host}/api/download?token=${encodeURIComponent(sign(f,expires))}`);

  const user = process.env.EMAIL_USER, pass = process.env.EMAIL_PASS;
  if (!user || !pass) return res.status(500).json({ message: 'Email not configured' });

  const transporter = nodemailer.createTransport({ service:'gmail', auth:{ user, pass } });
  const subject = 'Your DigitalNest Purchase / شكراً لشرائك من DigitalNest';
  const html = `<p>Hello,</p><p>Thanks for your purchase. Your download links (valid 24 hours):</p><ul>${links.map(l=>`<li><a href="${l}">${l}</a></li>`).join('')}</ul><hr/><p>مرحباً،</p><p>شكراً لشرائك. روابط التحميل صالحة لمدة ٢٤ ساعة:</p><ul>${links.map(l=>`<li><a href="${l}">${l}</a></li>`).join('')}</ul>`;

  try {
    await transporter.sendMail({ from: user, to: email, subject, html });
    return res.status(200).json({ ok:true });
  } catch (e) {
    console.error(e); return res.status(500).json({ message: e.message });
  }
}
