import { useState } from 'react';
import dynamic from 'next/dynamic';
import Router from 'next/router';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

export default function Admin() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [images, setImages] = useState([]);

  function handleFileChange(e) {
    const files = Array.from(e.target.files);
    Promise.all(files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      })
    })).then(results => setImages(results));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const body = { title, description: desc, content, tags: tags ? tags.split(',').map(t=>t.trim()) : [], images, slug };

    const res = await fetch('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (res.ok) {
      Router.push('/');
    } else {
      alert('Error creating post');
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Admin — Create Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input required placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div>
          <input placeholder="Short description" value={desc} onChange={e=>setDesc(e.target.value)} />
        </div>
        <div>
          <ReactQuill theme="snow" value={content} onChange={setContent} />
        </div>
        <div>
          <input placeholder="tags comma separated" value={tags} onChange={e=>setTags(e.target.value)} />
        </div>
        <div>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
