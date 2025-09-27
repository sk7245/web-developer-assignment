import useSWR from 'swr';
import Link from 'next/link';
import { useState } from 'react';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function Home() {
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('');
  const { data, error } = useSWR(`/api/blogs?q=${encodeURIComponent(q)}&tag=${encodeURIComponent(tag)}`, fetcher);

  if (error) return <div>Error loading posts.</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1>My Blog</h1>
      <div style={{ marginBottom: 12 }}>
        <input placeholder="Search title or description" value={q} onChange={(e)=>setQ(e.target.value)} />
        <input placeholder="Filter tag (exact)" value={tag} onChange={(e)=>setTag(e.target.value)} />
        <Link href="/admin"><button style={{ marginLeft: 8 }}>Admin</button></Link>
      </div>

      <div>
        {data.posts.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12 }}>
            <h2><Link href={`/posts/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.description}</p>
            <small>{new Date(p.publishedAt).toLocaleString()}</small>
            {p.tags?.length ? <div>Tags: {p.tags.join(', ')}</div> : null}
          </div>
        ))}
      </div>
    </div>
  )
}
