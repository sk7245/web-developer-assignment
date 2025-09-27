const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.blogPost.deleteMany();

  await prisma.blogPost.createMany({
    data: [
      {
        id: 'demo1',
        title: 'Welcome to the demo blog',
        slug: 'welcome-to-demo-blog',
        description: 'This is a seeded demo post',
        content: '<p>This is demo content. Replace with meaningful posts.</p>',
        publishedAt: new Date(),
        tags: ['demo','welcome'],
        images: []
      },
      {
        id: 'demo2',
        title: 'Second post',
        slug: 'second-post',
        description: 'Another example post',
        content: '<p>More demo content</p>',
        publishedAt: new Date(Date.now()-1000*60*60*24),
        tags: ['example'],
        images: []
      }
    ]
  });
}

main()
  .catch(e => console.error(e))
  .finally(async () => { await prisma.$disconnect(); });
