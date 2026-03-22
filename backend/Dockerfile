# Dockerfile
FROM node:18-alpine

WORKDIR /app

# انسخ package.json و package-lock.json الأول عشان نعمل cache للـ dependencies
COPY package*.json ./

# نسطب كل الـ dependencies
RUN npm install

# انسخ باقي ملفات المشروع
COPY . .

# expose port
EXPOSE 5000

# أمر التشغيل
CMD ["npm", "start"]