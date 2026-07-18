alert("js شغال");

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyC6gURpEULbwtJy4MSHTmV9SlyEJsAQ-Og",
    authDomain: "pami-4e1bf.firebaseapp.com",
      projectId: "pami-4e1bf",
        storageBucket: "pami-4e1bf.firebasestorage.app",
          messagingSenderId: "236688591023",
            appId: "1:236688591023:web:255a6cdc647a64cf682c5a"
            };


            const app = initializeApp(firebaseConfig);

            const db = getFirestore(app);


            window.addProduct = async function(){

            let name = document.getElementById("name").value;
            let price = document.getElementById("price").value;
            let image = document.getElementById("image").value;


            await addDoc(collection(db,"products"),{

            name:name,
            price:price,
            image:image

            });


            alert("تم إضافة المنتج ✅");

            }
