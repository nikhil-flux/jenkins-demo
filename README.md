# Jenkins CI/CD Pipeline

A small Express API that Jenkins lints, tests, containerises, scans, pushes and deploys.

```mermaid
flowchart LR
    A[git push] --> B[Jenkins polls] --> C[Lint and test] --> D[Docker build]
    D --> E[Trivy scan] --> F[Push to Docker Hub] --> G[Deploy] --> H{Healthy?}
    H -- yes --> I[Done]
    H -- no --> J[Roll back]
```

## What it shows

- Pipeline as code (`Jenkinsfile`) and Jenkins config as code (`jenkins/casc.yaml`)
- Images tagged with the Git commit, so every deploy is traceable
- Build fails on fixable HIGH or CRITICAL vulnerabilities
- Automatic rollback when the health check fails
- Credentials injected at runtime, never committed

## Run it

You need Docker with Compose and a Docker Hub access token.

```bash
cp .env.example .env        # fill in the values
docker compose up -d --build
```

1. Open http://localhost:8080 and log in as `admin`.
2. Select **New Item**, then **Multibranch Pipeline**.
3. Add a Git or GitHub branch source with your repository URL and save.

Jenkins then checks for new commits about every 2 minutes. Push and deploy run only on `main`.

After a deploy:

```bash
curl http://localhost:3000/health
```

## Develop

```bash
npm ci
npm run lint
npm test
```

## Roll back by hand

```bash
docker images jenkins-demo
sh deploy.sh jenkins-demo:<older-tag>
```

## Limitations

- Jenkins uses the host Docker socket, which gives it root-level control of the host. Use this for local learning only.
- Deploys replace a single container, so there is a few seconds of downtime.

## Pipeline run

![Pipeline](pipeline.png)
