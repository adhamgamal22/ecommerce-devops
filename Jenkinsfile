
pipeline {
    agent any

    environment {
        DOCKER_USER = 'adhamgamal74'
        BACKEND_IMAGE = 'adhamgamal74/devops-project-backend'
        FRONTEND_IMAGE = 'adhamgamal74/devops-project-frontend'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t ${BACKEND_IMAGE}:${BUILD_NUMBER} ./backend'
            }
        }


        stage('Build Frontend') { 
            steps {
                sh 'docker build -t ${FRONTEND_IMAGE}:${BUILD_NUMBER} ./frontend'
            }
        }

        stage('Push Images') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'DOCKER_USERNAME',
                        passwordVariable: 'DOCKER_PASSWORD'
                    )
                ]) {
                    sh '''
                        echo "$DOCKER_PASSWORD" | docker login \
                            -u "$DOCKER_USERNAME" --password-stdin

                        docker push ${BACKEND_IMAGE}:${BUILD_NUMBER}
                        docker push ${FRONTEND_IMAGE}:${BUILD_NUMBER}

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to Minikube') {
            steps {
                sh '''
                    kubectl set image deployment/backend \
                        backend=${BACKEND_IMAGE}:${BUILD_NUMBER} \
                        -n ecommerce

                    kubectl set image deployment/frontend \
                        frontend=${FRONTEND_IMAGE}:${BUILD_NUMBER} \
                        -n ecommerce

                    kubectl rollout status deployment/backend -n ecommerce
                    kubectl rollout status deployment/frontend -n ecommerce
                '''
            }
        }
    }
}
