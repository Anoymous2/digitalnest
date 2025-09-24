import '../styles/globals.css'
import { useEffect, useState, createContext } from 'react'
import Header from '../components/Header'

export const LangContext = createContext({ lang: 'en', setLang: () => {}, dark: true, setDark: ()=>{} });

function MyApp({ Component, pageProps }) {
  const [lang, setLang] = useState('en');
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('dn_lang');
    if (saved) setLang(saved);
    else {
      const nav = (navigator.language||'en').toLowerCase();
      if (nav.startsWith('ar')) setLang('ar');
    }
    const s = localStorage.getItem('dn_dark');
    if (s!==null) setDark(s==='true');
  },[]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dn_dark', dark?'true':'false');
  },[dark]);

  useEffect(()=>{ localStorage.setItem('dn_lang', lang) },[lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, dark, setDark }}>
      <div className={dark? 'dark': ''}>
        <Header />
        <main className="max-w-6xl mx-auto p-6">
          <Component {...pageProps} />
        </main>
      </div>
    </LangContext.Provider>
  )
}

export default MyApp
