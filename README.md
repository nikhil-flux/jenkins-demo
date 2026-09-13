# Jenkins CI/CD Pipeline

Automatically builds, tests, and deploys code when you push to GitHub.

## How It Works

Push code → GitHub → Jenkins → Auto-Build → Auto-Test → Auto-Deploy ✅

## Setup

1. **Start Jenkins**
```bash
docker run -d -p 8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts

2.	Open Jenkins
	•	Go to http://localhost:8080
	•	Paste initial password from Docker logs
3.	Add GitHub Credentials
	•	Jenkins → Manage Jenkins → Credentials → Add Credentials
	•	Use your GitHub username + Personal Access Token
4.	Create Pipeline Job
	•	Jenkins → New Item → Pipeline
	•	Add Repository URL: https://github.com/YOUR-USERNAME/jenkins-demo.git
	•	Add Script Path: Jenkinsfile

Push Changes
    git add .
    git commit -m "Your message"
    git push origin main

View Build Status
    Jenkins Dashboard → Job Name → Build History → Console Output

What It Does

	•	Checkout code
	•	Build app
	•	Run tests
	•	Deploy app
