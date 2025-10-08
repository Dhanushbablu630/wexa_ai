# 🚀 Node.js App: Docker, GitHub Actions & Kubernetes (Minikube) CI/CD Project

## 📋 Overview

This project demonstrates:
- How to containerize a Next.js app using Docker
- How to automate image builds and pushes to Docker Hub with GitHub Actions
- How to deploy your containerized app to Kubernetes (Minikube)

---

## 🛠 Technologies Used

- Next.js
- Docker & Docker Hub
- GitHub Actions (CI/CD)
- Kubernetes (Minikube)

---


## 📦 Project Structure
```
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
```

---
## 1️⃣ Local App Development

Clone the repo and enter the folder
git clone https://github.com/dhanushbablu630/wexa_ai.git
cd wexa_ai

Install dependencies
npm install

Run app locally (port 3000 by default)
npm run dev
Visit [http://localhost:3000](http://localhost:3000) to see your app running!

---

## 2️⃣ Dockerize the App

**Build Docker image:**
docker build -t dhanushdocker56/my-node-app:latest .

**Run container locally:**
Visit [http://localhost:8080](http://localhost:8080)

---

## 3️⃣ Set Up CI/CD with GitHub Actions + Docker Hub

- Workflow file: `.github/workflows/docker-publish.yml`
- Secrets:
    - `DOCKERHUB_USERNAME` = Your Docker Hub username
    - `DOCKERHUB_TOKEN` = Docker Hub access token (with push permissions)

**How it works:**
- Every push to `main` triggers:
    - Code checkout
    - Docker image build
    - Login to Docker Hub
    - Image push to `dhanushdocker56/my-node-app:latest`

**Check builds:**  
Go to the **Actions** tab in your repo for build status.

**Check images:**  
Visit [Docker Hub - dhanushdocker56/my-node-app](https://hub.docker.com/repository/docker/dhanushdocker56/my-node-app)

---

## 4️⃣ Deploy to Kubernetes (Minikube)

Start Minikube
minikube start

Apply manifests
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

Check resources
kubectl get pods
kubectl get svc

---

## 5️⃣ Access the App (Cloud/VM)

**Docker Standalone:**
- Open EC2 security group port 8080.
- Visit `http://<your-ec2-public-ip>:8080` in your browser.

**Minikube/K8s (Port-Forward method):**
kubectl port-forward svc/nodejs-service 8080:3000
Visit [http://localhost:8080](http://localhost:8080)

---

## 🙋 Author

**Name**: Dhanushbablu630  
**Docker Hub**: [dhanushdocker56/my-node-app](https://hub.docker.com/repository/docker/dhanushdocker56/my-node-app)


---

## 🎯 Summary of Steps

1. Develop with Next.js (locally)
2. Containerize with Docker
3. Push code to GitHub → triggers Actions → builds image & pushes to Docker Hub
4. Deploy image on Kubernetes in Minikube
5. Access app via Docker/Kubernetes

---

### Some ScreenShorts of my Project
1. <img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/0000d2b1-d42e-40b7-935c-5530b3106e08" />


**This README documents every step needed to reproduce, build, automate, and deploy with industry-standard DevOps tooling.**

