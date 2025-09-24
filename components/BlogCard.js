import Link from 'next/link'
export default function BlogCard({ post, lang }){
  return (
    <div className="card">
      {post.image && <img src={post.image} className="w-full h-40 object-cover rounded mb-4" />}
      <h3 className="font-semibold text-lg">{lang==='en' ? (post.data.title_en || post.data.title) : (post.data.title_ar || post.data.title)}</h3>
      <p className="text-slate-300 text-sm">{lang==='en' ? (post.data.excerpt_en||'') : (post.data.excerpt_ar||'')}</p>
      <div className="mt-4">
        <Link href={'/blog/'+post.slug}><a className="text-indigo-400">{lang==='en'?'Read More':'اقرأ المزيد'}</a></Link>
      </div>
    </div>
  )
}
