# CI/CD Pipeline with Jenkins, Docker, and Kubernetes

## Project Overview

This project demonstrates the implementation of an automated CI/CD pipeline using **Jenkins, GitHub, Docker, and Kubernetes**. The goal is to automate the application build and deployment process, reduce manual effort, and provide a consistent application delivery workflow.

The application source code is maintained in GitHub, and Jenkins is used to automate pipeline execution. Docker is used to containerize the application, while Kubernetes manages application deployment and container orchestration.

## Technologies Used

- **Git & GitHub:** Source code management and version control.
- **Jenkins:** CI/CD pipeline automation.
- **Docker:** Application containerization.
- **Docker Hub:** Docker image storage and distribution.
- **Kubernetes:** Container orchestration and deployment management.
- **Linux (Ubuntu):** Server environment.

## Project Workflow

1. Developer pushes application code to the GitHub repository.
2. Jenkins retrieves the latest source code from GitHub.
3. Jenkins executes the pipeline stages for building and validating the application.
4. Docker builds a container image for the application.
5. The Docker image is pushed to Docker Hub.
6. Kubernetes deploys the containerized application using Deployment and Service configurations.
7. Kubernetes helps manage application availability, scaling, and rolling updates.

## Key Features

- Automated CI/CD pipeline using Jenkins.
- GitHub integration for source code management.
- Docker-based application containerization.
- Docker image management using Docker Hub.
- Kubernetes-based application deployment.
- Deployment management using Kubernetes YAML manifests.
- Simplified and repeatable application delivery.

## Project Structure

```text
docker_k8s_cicd/
│
├── app/
│   ├── server.js
│   └── package.json
│
├── Dockerfile
├── Jenkinsfile
├── deployment.yaml
├── service.yaml
└── README.md
```

## Project Objective

To gain practical experience in implementing an end-to-end DevOps CI/CD workflow by integrating Jenkins, GitHub, Docker, and Kubernetes for automated application delivery and deployment.

## Author

**Nadeem Hussain**  
DevOps & Cloud Engineer

- GitHub: https://github.com/mn054640-ui
- LinkedIn: https://linkedin.com/in/nadeem-hussain-5b694a219

