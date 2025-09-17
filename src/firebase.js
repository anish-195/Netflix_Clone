
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth/cordova";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBexkoQ3Yy76puXlfAcnaI2N7V0wWxTA8g",
  authDomain: "netflix-clone-d8584.firebaseapp.com",
  projectId: "netflix-clone-d8584",
  storageBucket: "netflix-clone-d8584.firebasestorage.app",
  messagingSenderId: "1053075898334",
  appId: "1:1053075898334:web:3084bda13455163422274f"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
  try{
    const res = await  createUserWithEmailAndPassword(auth, email, password)
    const user = res.user;
    await addDoc(collection(db, "user"),{
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    })
  }catch(error){
   toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const login = async (email, password)=>{
  try{
    await signInWithEmailAndPassword(auth, email, password)
  }catch(error){
    console.log(error)
   toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const logout = ()=>{
  signOut(auth)
}

export {auth,db,login,signup,logout};