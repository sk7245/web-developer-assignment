import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  const { slug } = req.query;

  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });

    if (!post) return res.status(404).json({ error: 'Not found' });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
