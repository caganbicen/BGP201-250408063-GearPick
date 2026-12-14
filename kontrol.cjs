const {initializeApp,deleteApp}=require('firebase/app')
const {getFirestore,collection,query,limit,getDocsFromServer}=require('firebase/firestore')
async function check(){
 process.loadEnvFile('.env');const c={apiKey:process.env.EXPO_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,storageBucket:process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,messagingSenderId:process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,appId:process.env.EXPO_PUBLIC_FIREBASE_APP_ID,measurementId:process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID}
 const missing=['apiKey','appId','projectId'].filter(k=>!c[k]?.trim())
 if(missing.length)throw Error('Firebase bağlı değil. firebase.config.json eksikleri: '+missing.join(', '))
 const app=initializeApp(c)
 try{
 const db=getFirestore(app)
 await getDocsFromServer(query(collection(db,'products'),limit(1)))
 console.log('Firestore katalog okuması başarılı. Proje: '+c.projectId)
 console.log('Giriş ve kişisel liste yazma işlemlerini ayrıca telefondan doğrula.')
 }finally{await deleteApp(app)}
}
check().catch(e=>{console.error(e.code||e.message);process.exitCode=1})
