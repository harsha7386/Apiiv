#!/bin/bash
# AWS Backend Deployment Script

echo "🚀 Deploying APIIV Backend to AWS EC2..."

# Variables
APP_NAME="apiiv-backend"
JAR_FILE="target/apiiv-backend-1.0.0.jar"

# Stop existing service
sudo systemctl stop $APP_NAME 2>/dev/null || true

# Pull latest code
git pull origin main

# Build application
mvn clean package -DskipTests

# Start application
nohup java -jar $JAR_FILE --spring.profiles.active=prod > app.log 2>&1 &

echo "✅ Backend deployment completed!"