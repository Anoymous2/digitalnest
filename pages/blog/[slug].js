import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'
import { useContext } from 'react'
import { LangContext } from '../_app'
import Link from 'next/link'

export default function Post({ html, data }){
  const { lang } = useContext(LangContext) || { lang: 'en' };
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{lang==='en' ? (data.title_en||data.title) : (data.title_ar||data.title)}</h1>
      <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="mt-6"><Link href="/blog"><a className="text-indigo-400">← {lang==='en'?'Back':'العودة'}</a></Link></div>
    </div>
  )
}

export async function getStaticPaths(){
  const postsDir = path.join(process.cwd(),'content','blog');
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
  const paths = files.map(f => ({ params: { slug: f.replace(/\.md$/,'') } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }){
  const postsDir = path.join(process.cwd(),'content','blog');
  const raw = fs.readFileSync(path.join(postsDir, params.slug+'.md'),'utf8');
  const { data, content } = matter(raw);
  const html = marked.parse(content);
  return { props: { html, data } };
}
