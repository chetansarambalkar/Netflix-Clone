// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut} from "firebase/auth/cordova";
import { 
    addDoc,
    collection,
    getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxfdRMgBuHHWXjDkLjXmnCoWIrT4ouORM",
  authDomain: "netflix-clone-5f0f1.firebaseapp.com",
  projectId: "netflix-clone-5f0f1",
  storageBucket: "netflix-clone-5f0f1.firebasestorage.app",
  messagingSenderId: "332552767532",
  appId: "1:332552767532:web:046c98ec73aa6b59666989"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const db=getFirestore(app)

const signup= async(name,email,password)=>{
    try{
       const res=await createUserWithEmailAndPassword(auth, email, password)
       const user=res.user;
       await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authProvider:"local",
        email,
       });
       console.log(name)
    } catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }

}

const login= async (email,password)=>{
    try{
        await  signInWithEmailAndPassword(auth,email,password)
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }

}
const logout=()=>{
    signOut(auth);
}
export {auth, db, login, signup, logout};