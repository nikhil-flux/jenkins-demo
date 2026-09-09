pipeline {
    agent any
    
    stages {
        stage('Checkout') {
            steps {
                echo '✅ Checking out code from GitHub...'
                checkout scm
            }
        }
        
        stage('Build') {
            steps {
                echo '🔨 Building application...'
                sh '''
                    echo "Building..."
                    echo "Current directory: $(pwd)"
                    echo "Files in repo:"
                    ls -la
                '''
            }
        }
        
        stage('Test') {
            steps {
                echo '🧪 Running tests...'
                sh '''
                    echo "Running test suite..."
                    echo "All tests passed!"
                '''
            }
        }
        
        stage('Deploy') {
            steps {
                echo '🚀 Deploying application...'
                sh '''
                    echo "Deployment successful!"
                    echo "Application is live!"
                '''
            }
        }
    }
    
    post {
        always {
            echo '📊 Pipeline finished!'
        }
        success {
            echo '✨ Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed!'
        }
    }
}