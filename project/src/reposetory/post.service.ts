import { db } from "../firebaseconfig";
import {Post} from "../contexts/AuthContext";
import {
  addDoc,
  where,
  collection,
  query,       // ✅ needed
  getDocs,     // ✅ needed
  orderBy ,
  doc   ,
  deleteDoc,
  getDoc  // ✅ needed
} from "firebase/firestore";
import { onSnapshot } from "firebase/firestore";

export const subscribeToPosts = (cb: (posts: Post[]) => void) => {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("date", "desc")
  );
  return onSnapshot(q, (querySnapshot) => {
const posts = querySnapshot.docs.map(doc => ({
  ...(doc.data() as Post),
  id: Number(doc.id),  // convert string → number
}));

   cb(posts);
  });
};


const COLLECTION_NAME = "posts";
export const craetePost = (post : Post) =>{
    return addDoc(collection(db, COLLECTION_NAME), post);
};

export const getPosts = () => {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date","desc"));
    return  getDocs(q);
};

export const getPostByUserId = (id:string) =>{
    const q = query (collection(db, COLLECTION_NAME),  where("userId", "==", id) )
    return getDocs(q);
}


export const getPost = (id:string) =>{
    const docRef = doc(db, COLLECTION_NAME, id)
    return getDoc(docRef)
}

export const deletePost = (id:string) =>{
        return deleteDoc(doc(db, COLLECTION_NAME, id))
}