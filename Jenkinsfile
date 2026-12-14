pipeline {
  agent {
    docker {
      image 'mcr.microsoft.com/playwright:v1.66.0-noble'
      args '--ipc=host'
    }
  }

  environment {
    CI = 'true'
    HOME = "${env.WORKSPACE}"
  }

  options {
    timeout(time: 30, unit: 'MINUTES')
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }
    stage('Lint und Typprüfung') {
      steps {
        sh 'npm run check'
      }
    }
    stage('Tests') {
      steps {
        sh 'npm test'
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'test-results/junit.xml'
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
    }
  }
}
