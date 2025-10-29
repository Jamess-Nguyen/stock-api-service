FROM node:20-bookworm

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@8 --activate

COPY . .

RUN pnpm install

EXPOSE 3000

CMD ["pnpm", "dev"]