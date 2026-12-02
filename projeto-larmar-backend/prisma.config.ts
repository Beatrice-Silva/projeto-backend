import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: { url: process.env.DATABASE_URL },
});
e32e2c2ce0d8eef512560f374114056b71baad7b55cf1c955a5f9c4f2764fa4b89ac82a7665bc543267a26104062a1c03c5617d51cba0818e12e600cf234d25e