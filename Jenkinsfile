pipeline {
  agent any

  environment {
    NODE_ENV = 'test'
    BROWSER = 'chromium'
  }

  options {
    ansiColor('xterm')
    timestamps()
    buildDiscarder(logRotator(daysToKeepStr: '14', numToKeepStr: '10'))
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm ci'
          } else {
            bat 'npm ci'
          }
        }
      }
    }

    stage('Install Playwright Browsers') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright install chromium'
          } else {
            bat 'npx playwright install chromium'
          }
        }
      }
    }

    stage('Run BDD Tests') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm test'
          } else {
            bat 'npm test'
          }
        }
      }
    }

    stage('Archive Artifacts') {
      when {
        always()
      }
      steps {
        archiveArtifacts artifacts: 'reports/**/*.json, screenshots/**/*.png, videos/**/*.webm', allowEmptyArchive: true
      }
    }
  }

  post {
    always {
      script {
        if (fileExists('reports/cucumber-report.json')) {
          echo 'Cucumber report generated.'
        }
      }
    }
    failure {
      echo 'Build failed: inspect the logs and artifacts.'
    }
  }
}
