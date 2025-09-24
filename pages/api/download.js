import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

const DOWNLOAD_SECRET = process.env.DOWNLOAD_SECRET || 'change_this_secret'

function verify(tokenB64){
  try {
    const decoded = Buffer.from(tokenB64,'base64').toString('utf8');
    const [filename, expires, sig] = decoded.split('|');
    const expected = crypto.createHmac('sha256', DOWNLOAD_SECRET).update(`${filename}|${expires}`).digest('hex');
    if (expected !== sig) return null;
    if (Date.now() > parseInt(expires,10)) return null;
    return filename;
  } catch(e){ return null; }
}

export default function handler(req,res){
  const { token } = req.query;
  if (!token) return res.status(400).end('Missing token');
  const filename = verify(token);
  if (!filename) return res.status(403).end('Invalid/expired');
  const filePath = path.join(process.cwd(), filename);
  if (!fs.existsSync(filePath)) return res.status(404).end('Not found');
  const stat = fs.statSync(filePath);
  res.setHeader('Content-Length', stat.size);
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Disposition', 'attachment; filename=' + require('path').basename(filePath));
  fs.createReadStream(filePath).pipe(res);
}
