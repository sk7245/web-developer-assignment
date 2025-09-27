import { useRouter } from 'next/router';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function Post() {
  const router = useRouter();
  const { slug } = router.query;
  const { data, error } = useSWR(slug ? `/api/blogs/${slug}` : null, fetcher);

  if (error) return <div>Error loading post.</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <article style={{ padding: 24 }}>
      <h1>{data.title}</h1>
      <small>{new Date(data.publishedAt).toLocaleString()}</small>
      <div dangerouslySetInnerHTML={{ __html: data.content }} />
      {data.images?.length ? (
        <div>
          {data.images.map((img, i) => (
            <img key={i} src={img} alt={`image-${i}`} style={{ maxWidth: '100%', marginTop: 12 }} />
          ))}
        </div>
      ) : null}
    </article>
  );
}
