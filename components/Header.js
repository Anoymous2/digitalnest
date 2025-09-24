import Link from 'next/link'
import { useContext } from 'react'
import { LangContext } from '../pages/_app'

export default function Header(){
  const { lang, setLang, dark, setDark } = useContext(LangContext);
  return (
    <header className="py-4 border-b border-white/6 mb-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/"><a className="flex items-center gap-3"><img src="/logo.png" alt="DigitalNest" width="40"/><span className="text-xl font-bold">DigitalNest</span></a></Link>
        <nav className="flex gap-4 items-center">
          <Link href="/"><a className="text-sm">{lang==='en'?'Home':'الرئيسية'}</a></Link>
          <Link href="/blog"><a className="text-sm">{lang==='en'?'Blog':'المدونة'}</a></Link>
          <button className="px-3 py-1 border rounded text-sm" onClick={()=>setLang(lang==='en'?'ar':'en')}>{lang==='en'?'العربية':'English'}</button>
          <button className="px-3 py-1 ml-2 rounded text-sm bg-white/6" onClick={()=>setDark(!dark)}>{dark?(lang==='en'?'Light':'فاتح'):(lang==='en'?'Dark':'داكن')}</button>
        </nav>
      </div>
    </header>
  )
}
