ARG NODE_VERSION=22.21.0
FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production
WORKDIR /usr/src/app

# Copy only the package files first, so this layer stays cached
# until the dependencies change.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Run as a non-root user.
USER node

COPY . .

EXPOSE 5000
CMD ["node", "server.js"]
