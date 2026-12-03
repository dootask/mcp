# syntax=docker/dockerfile:1

FROM --platform=$BUILDPLATFORM node:20-alpine AS deps
WORKDIR /app
COPY server/package.json server/package-lock.json* ./server/
COPY guide/package.json ./guide/
RUN cd server \
 && npm install
RUN cd guide \
 && npm install

FROM deps AS build
COPY server ./server
COPY guide ./guide
WORKDIR /app/server
RUN npm run build \
 && npm prune --omit=dev

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/server/dist ./dist
COPY --from=build /app/server/package.json ./package.json
COPY --from=build /app/server/node_modules ./node_modules
COPY --from=build /app/guide/dist ./guide/dist

CMD ["node", "dist/index.js"]
