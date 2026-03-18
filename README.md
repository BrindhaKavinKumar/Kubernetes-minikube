# 🚀 Kubernetes Application Deployment with Observability

This project demonstrates deploying a containerized Node.js web application on Kubernetes (Minikube) with full observability using Prometheus and Grafana.

---

## 📌 Project Overview

In this project, a simple Node.js application is containerized using Docker and deployed on a local Kubernetes cluster using Minikube. The application is monitored using Prometheus, and metrics are visualized using Grafana dashboards.

---

## 🧰 Tech Stack

* **Docker** – Containerization
* **Kubernetes (Minikube)** – Container orchestration
* **kubectl** – Kubernetes CLI
* **Helm** – Package manager for Kubernetes
* **Prometheus** – Metrics collection
* **Grafana** – Visualization dashboards
* **Node.js (Express)** – Web application

---

## 📂 Project Structure

```
k8s-observability-project/
├── app/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── k8s/
│   ├── namespace.yaml
│   ├── deployment.yaml
│   ├── service.yaml
│   └── servicemonitor.yaml
├── screenshots/
├── README.md
└── .gitignore
```

---

## ⚙️ Features

* Containerized Node.js web application
* Kubernetes Deployment with multiple replicas
* Service exposure using NodePort
* Namespace-based resource isolation
* Prometheus metrics scraping using ServiceMonitor
* Grafana dashboards for visualization
* Real-time monitoring of:

  * CPU usage
  * Memory usage
  * Pod count
  * Request metrics
* Scaling and troubleshooting practice

---

## 🧠 Architecture

```
User → Service (NodePort) → Pods (Node.js App)
                                 ↓
                           /metrics endpoint
                                 ↓
                           Prometheus
                                 ↓
                             Grafana
```

---

## 🛠️ Setup Instructions

### 1️⃣ Start Minikube

```
minikube start --driver=docker
```

---

### 2️⃣ Build Docker Image

```
cd app
docker build -t k8s-observability-app:v3 .
minikube image load k8s-observability-app:v3
```

---

### 3️⃣ Deploy Kubernetes Resources

```
kubectl apply -f k8s/
```

Verify:

```
kubectl get pods -n webapp
kubectl get svc -n webapp
```

---

### 4️⃣ Access Application

```
minikube service webapp-service -n webapp --url
```

---

### 5️⃣ Install Monitoring Stack (Prometheus + Grafana)

```
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

kubectl create namespace monitoring

helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring
```

---

### 6️⃣ Access Grafana

```
kubectl port-forward svc/monitoring-grafana 3001:80 -n monitoring
```

Open:

```
http://localhost:3001
```

Login:

* Username: `admin`
* Password:

```
kubectl get secret monitoring-grafana -n monitoring -o jsonpath="{.data.admin-password}" | base64 --decode
```

---

### 7️⃣ Verify Prometheus Targets

```
kubectl port-forward svc/monitoring-kube-prometheus-prometheus 9090:9090 -n monitoring
```

Open:

```
http://localhost:9090
```

Go to:
👉 Status → Targets

---

## 📊 Observability Setup

* Metrics exposed via `/metrics` endpoint using `prom-client`
* Prometheus scrapes metrics using ServiceMonitor
* Grafana visualizes metrics via dashboards

### Sample Metrics:

* `http_requests_total`
* `container_cpu_usage_seconds_total`
* `container_memory_usage_bytes`

---

## 🔍 Useful Commands

### Check Pods

```
kubectl get pods -n webapp
```

### View Logs

```
kubectl logs <pod-name> -n webapp
```

### Scale Application

```
kubectl scale deployment webapp-deployment --replicas=4 -n webapp
```

### Delete Pod (self-healing demo)

```
kubectl delete pod <pod-name> -n webapp
```

---

## 🧪 Demonstrations

* Horizontal scaling (increase replicas)
* Pod auto-recreation after deletion
* Real-time monitoring in Grafana
* Metrics scraping via Prometheus

---

## 🧠 Key Learnings

* Kubernetes core concepts (Deployment, Service, Namespace)
* Container orchestration using Minikube
* Observability using Prometheus and Grafana
* Metrics exposure and scraping
* Debugging Kubernetes workloads
* Scaling and self-healing mechanisms

---

## 🚀 Future Improvements

* Add CI/CD pipeline using GitHub Actions
* Implement Horizontal Pod Autoscaler (HPA)
* Add Ingress for external access
* Configure Prometheus alerting rules
* Deploy on cloud (AWS EKS / GKE)

---

## 🙌 Conclusion

This project provides a complete hands-on understanding of Kubernetes deployment and observability. It demonstrates real-world DevOps practices including monitoring, scaling, and troubleshooting.

---
