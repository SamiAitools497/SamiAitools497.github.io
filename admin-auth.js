/* Admin authentication, shared by both management views. Firebase Rules are the authority. */
(()=>{'use strict';
const CONFIG=Object.freeze({"apiKey":"AIzaSyCI5eCIEWVaDyLb7XiY9UcS1Vt0ZOA3InI","authDomain":"samiaitools-9f7e6.firebaseapp.com","databaseURL":"https://samiaitools-9f7e6-default-rtdb.asia-southeast1.firebasedatabase.app","projectId":"samiaitools-9f7e6","storageBucket":"samiaitools-9f7e6.firebasestorage.app","messagingSenderId":"179780478166","appId":"1:179780478166:web:7741d023685876e01d9577"});
let auth=null,db=null,roleRef=null,authorized=false,started=false,epoch=0,opts=null;
function clearLegacy(){
 try{localStorage.removeItem('sami_gh_pat');localStorage.removeItem('sami_fb_config')}catch{}
 try{sessionStorage.removeItem('sami_admin')}catch{}
}
function disableRole(){
 authorized=false;
 if(roleRef){roleRef.off();roleRef=null}
}
let denial='';
function deny(message){
 disableRole();denial=message;opts.onSignedOut(message);
 auth?.signOut().catch(()=>{});
}
async function start(callbacks){
 if(started)return;started=true;opts=callbacks;clearLegacy();
 try{
  if(!window.firebase?.auth||!window.firebase?.database)throw Error('Firebase SDK unavailable');
  if(!firebase.apps.length)firebase.initializeApp(CONFIG);
  auth=firebase.auth();db=firebase.database();
  await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
  auth.onAuthStateChanged(user=>{
   const version=++epoch;disableRole();
   if(!user){opts.onSignedOut(denial);denial='';return}
   opts.onSignedOut('Checking administrator permission…');
   roleRef=db.ref('admins/'+user.uid);
   roleRef.on('value',snap=>{
    if(version!==epoch||auth.currentUser?.uid!==user.uid)return;
    if(snap.val()===true){if(!authorized){authorized=true;opts.onReady(user)}}
    else deny('This account is not authorized as an administrator.');
   },()=>{
    if(version===epoch)deny('Administrator permission could not be verified. Check Firebase Database Rules.');
   });
  },()=>{disableRole();opts.onSignedOut('Could not restore your sign-in. Please retry.');});
 }catch{disableRole();opts.onSignedOut('Secure login is unavailable. Check your connection and Firebase setup.');}
}
async function login(email,password){
 if(!auth)throw Error('Secure login is not ready. Please reload.');
 try{await auth.signInWithEmailAndPassword(email.trim(),password)}
 catch{throw Error('Sign-in failed. Check your email, password and Firebase Authentication setup.')}
}
async function logout(){
 if(!auth)return;
 disableRole();epoch++;clearLegacy();
 await auth.signOut();
}
const api={start,login,logout,authorized:()=>authorized,database:()=>authorized?db:null,config:()=>({...CONFIG})};
Object.defineProperty(window,'SamiAdminAuth',{value:Object.freeze(api),writable:false,configurable:false});
})();
