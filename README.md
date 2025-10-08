Overview
This project demonstrates how to containerize a Next.js application, automate builds and Docker image publishing with GitHub Actions and Docker Hub, and deploy to Kubernetes on Minikube.
All steps—from local development to production deployment—are fully automated and documented.

Table of Contents
Features

Technologies Used

Step 1: Local Development

Step 2: Dockerization

Step 3: CI/CD with GitHub Actions

Step 4: Deploy to Kubernetes (Minikube)

Step 5: Access and Test

Repository Structure

Author

Features
Next.js app containerized using Docker

Automatic build and push to Docker Hub using GitHub Actions

Kubernetes manifests for scalable deployment

Step-by-step instructions for local and cloud

Technologies Used
Next.js

Docker, Docker Hub

GitHub Actions

Kubernetes (Manifests, Minikube)

Step 1: Local Development
Clone the repo:

bash
git clone https://github.com/dhanushbablu630/wexa_ai.git
cd wexa_ai
Install dependencies:

bash
npm install
Start the app locally for development:

bash
npm run dev
The app runs on http://localhost:3000.

Step 2: Dockerization
Build the Docker image:

bash
docker build -t dhanushdocker56/my-node-app:latest .
Run the Docker container locally:

bash
docker run -d -p 8080:3000 dhanushdocker56/my-node-app:latest
Access at http://localhost:8080.

Step 3: CI/CD with GitHub Actions
Automatic build and Docker image push on every code update:

When you push to main, GitHub Actions:

Checks out code

Builds the Docker image

Pushes the image to Docker Hub (dhanushdocker56/my-node-app:latest)

Workflow file:
.github/workflows/docker-publish.yml

Secrets management:

Creates Docker Hub access token with write privilege.

Adds DOCKERHUB_USERNAME and DOCKERHUB_TOKEN as repo secrets.

Step 4: Deploy to Kubernetes (Minikube)
Deployment instructions:

Start Minikube:

bash
minikube start
Apply Kubernetes manifests:

bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
Check status:

bash
kubectl get pods
kubectl get svc
Step 5: Access and Test
For Docker:
Open http://<your-ec2-ip>:8080 (if running on EC2, ensure security group port 8080 is open).

For Minikube:
Use port-forward or SSH tunnel for cloud VMs:

bash
kubectl port-forward svc/nodejs-service 8080:3000
Access at http://localhost:8080.

Repository Structure
text
wexa_ai/
├── k8s/
│   ├── deployment.yaml
│   └── service.yaml
├── Dockerfile
├── .github/
│   └── workflows/
│       └── docker-publish.yml
├── package.json
└── README.md
Author
Dhanushbablu630

Docker Hub: dhanushdocker56

This project demonstrates seamless CI/CD for containerized web applications
using best practices with Docker, GitHub Actions, and Kubernetes.
