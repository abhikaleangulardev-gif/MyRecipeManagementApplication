pipeline {
    // Jenkins मध्ये Global Tool Configuration मध्ये NodeJS साठी दिलेले नाव
    agent { label 'master' } // किंवा तुमचा योग्य agent/slave node
    
    tools {
        // 'Node_18' हे नाव Global Tool Configuration मधून आले आहे
        nodejs 'Node_18' 
    }

    stages {
        stage('Checkout Code') {
            steps {
                // Git मधून कोड क्लोन करा
                checkout scm 
            }
        }
        
        stage('Install Dependencies') {
            steps {
                // npm install कमांड चालवा
                sh 'npm install'
            }
        }
        
        stage('Build Angular App') {
            steps {
                // Angular production build तयार करा. 
                // --base-href '/' तुमच्या ॲपच्या सर्व्हिंगनुसार बदला
                sh 'npm run build -- --configuration=production --base-href /' 
            }
        }
        
        stage('Deploy') {
            steps {
                // येथे build झालेले कोड तुमच्या सर्व्हर लोकेशनवर कॉपी करा.
                // उदाहरणार्थ: dist/my-app/browser मधून /var/www/html/recipe-app ला कॉपी करत आहोत.
                // हा पाथ (Path) तुमच्या सर्व्हरनुसार **बदला**.
                sh 'cp -R dist/my-recipe-management-application/browser/* /var/www/html/recipe-app/'
                
                echo 'Deployment Complete!'
            }
        }
    }
}