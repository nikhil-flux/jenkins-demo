pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 20, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    // Local Jenkins cannot receive GitHub webhooks, so poll for changes
    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Install') {
            steps {
                script {
                    env.IMAGE_TAG = sh(script: 'git rev-parse --short=12 HEAD', returnStdout: true).trim()
                }
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                sh 'npm run test:ci'
            }
            post {
                always {
                    junit 'test-results.xml'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build --pull --build-arg APP_VERSION=$IMAGE_TAG -t jenkins-demo:$IMAGE_TAG .'
            }
        }

        stage('Security Scan') {
            steps {
                sh '''
                    docker run --rm \
                        -v /var/run/docker.sock:/var/run/docker.sock \
                        -v trivy-cache:/root/.cache/ \
                        aquasec/trivy:0.77.0 image \
                        --exit-code 1 --severity HIGH,CRITICAL --ignore-unfixed \
                        jenkins-demo:$IMAGE_TAG
                '''
            }
        }

        stage('Push') {
            when { branch 'main' }
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub',
                        usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_TOKEN')]) {
                    sh '''
                        echo "$DOCKER_TOKEN" | docker login -u "$DOCKER_USER" --password-stdin
                        docker tag jenkins-demo:$IMAGE_TAG "$DOCKER_USER/jenkins-demo:$IMAGE_TAG"
                        docker push "$DOCKER_USER/jenkins-demo:$IMAGE_TAG"
                    '''
                }
            }
            post {
                always {
                    sh 'docker logout'
                }
            }
        }

        stage('Deploy') {
            when { branch 'main' }
            steps {
                sh 'sh deploy.sh jenkins-demo:$IMAGE_TAG'
            }
        }
    }

    post {
        success { echo "Pipeline passed for ${env.IMAGE_TAG}" }
        failure { echo 'Pipeline failed. Check the stage logs above.' }
    }
}
