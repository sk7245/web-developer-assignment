import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { page = 1, limit = 10, q = '', tag } = req.query;
      const pageNum = Math.max(1, parseInt(page, 10));
      const pageSize = Math.min(100, parseInt(limit, 10));

      const where = {
        AND: [
          q
            ? {
                OR: [
                  { title: { contains: q, mode: 'insensitive' } },
                  { description: { contains: q, mode: 'insensitive' } },
                ],
              }
            : undefined,
          tag
            ? {
                tags: { has: tag }
              }
            : undefined,
        ].filter(Boolean),
      };

      const [total, posts] = await prisma.$transaction([
        prisma.blogPost.count({ where }),
        prisma.blogPost.findMany({
          where,
          orderBy: { publishedAt: 'desc' },
          skip: (pageNum - 1) * pageSize,
          take: pageSize,
          select: {
            id: true,
            title: true,
            slug: true,
            description: true,
            publishedAt: true,
            tags: true,
            images: true
          }
        }),
      ]);

      res.json({ total, page: pageNum, pageSize, posts });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  else if (req.method === 'POST') {
    try {
      const { title, description, content, tags = [], images = [], slug } = req.body;
      if (!title || !content) return res.status(400).json({ error: 'Missing required fields' });

      let postSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      let suffix = 0;
      while (true) {
        const exists = await prisma.blogPost.findUnique({ where: { slug: postSlug } });
        if (!exists) break;
        suffix += 1;
        postSlug = `${postSlug}-${suffix}`;
      }

      const newPost = await prisma.blogPost.create({
        data: {
          title,
          slug: postSlug,
          description,
          content,
          tags,
          images,
        }
      });

      res.status(201).json(newPost);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  else {
    res.setHeader('Allow', 'GET, POST');
    res.status(405).end('Method Not Allowed');
  }
}
