FROM node:22-alpine AS base
WORKDIR /app

RUN apk add --no-cache libc6-compat

COPY package*.json .

FROM base AS dependencies
RUN npm install

FROM dependencies AS dev
COPY . .   
CMD ["npm", "run", "dev"]  


FROM dependencies AS build
COPY . .
RUN npm run build         

# Production stage 
FROM node:22-alpine AS prod
WORKDIR /app

RUN apk add --no-cache libc6-compat

# Copy only what's needed from build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/package*.json ./

# COPY --from=build /app/prisma.config.ts ./

RUN npm install --only=production && npm cache clean --force

RUN addgroup -g 1001 -S nodejs && \
    adduser -S appuser -u 1001
USER appuser

EXPOSE 8000

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/server.js"]