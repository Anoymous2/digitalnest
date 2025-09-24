import products from '../data/products'
import ProductCard from '../components/ProductCard'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import BlogCard from '../components/BlogCard'
import { useContext } from 'react'
import { LangContext } from './_app'

export default function Home({ posts }){
  const { lang } = useContext(LangContext);
  return (
    <div>
      <section className="mb-12">
        <div className="rounded-2xl p-10 bg-gradient-to-r from-slate-800 to-indigo-900">
          <h1 className="text-4xl font-extrabold mb-3">{lang==='en' ? 'Build Your Digital Future' : 'ابنِ مستقبلك الرقمي'}</h1>
          <p className="text-slate-300 mb-6">{lang==='en' ? 'Courses, templates and tools to grow your online income.' : 'دورات وقوالب وأدوات لتنمية دخلك عبر الإنترنت.'}</p>
        </div>
      </section>

      <section id="products" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{lang==='en' ? 'Products' : 'المنتجات'}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} lang={lang} />)}
        </div>
      </section>

      <section id="blog" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{lang==='en' ? 'Latest Posts' : 'أحدث المقالات'}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map(p => <BlogCard key={p.slug} post={p} lang={lang} />)}
        </div>
      </section>
    </div>
  )
}

export async function getStaticProps(){
  const postsDir = path.join(process.cwd(),'content','blog');
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
  const posts = files.map(f => {
    const raw = fs.readFileSync(path.join(postsDir,f),'utf8');
    const data = matter(raw).data;
    return { slug: f.replace(/\.md$/,''), data, image: data.image || null }
  });
  return { props: { posts } }
}
