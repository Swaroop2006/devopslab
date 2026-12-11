# 1. Use Node.js as the base image
FROM node:22

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install project dependencies
RUN npm install

# 5. Copy the application code
COPY . .

# 6. Expose the application port
EXPOSE 3000

# 7. Start the application
CMD ["node", "server.js"]