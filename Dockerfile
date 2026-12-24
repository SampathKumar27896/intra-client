
FROM node:22-alpine

WORKDIR /app

# Copy dependency definitions
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application source
COPY . .

# Next.js port
EXPOSE 3000

# Start Next.js development server
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
