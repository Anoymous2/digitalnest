import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function ThankYou(){
  const router = useRouter();
  const { email } = router.query;
  const [status, setStatus] = useState('sending');
  useEffect(()=>{
    if (!email) return;
    fetch('/api/send-email', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email }) })
      .then(r=>r.json()).then(()=>setStatus('sent')).catch(()=>setStatus('failed'));
  },[email]);
  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">Thank you for your purchase</h1>
      <p className="mb-4">An email with secure download links has been sent to <strong>{email}</strong>.</p>
      <p className="text-sm text-slate-400">Links expire in 24 hours.</p>
    </div>
  )
}
