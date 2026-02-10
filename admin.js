// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlyv76kOYDk_t9R-s07SsChO9zYLpiKKg",
  authDomain: "drunkenwok-foodtruck-41c5b.firebaseapp.com",
  projectId: "drunkenwok-foodtruck-41c5b",
  storageBucket: "drunkenwok-foodtruck-41c5b.firebasestorage.app",
  messagingSenderId: "1034653158336",
  appId: "1:1034653158336:web:c5b73808c63d54a8ab9625",
  measurementId: "G-L449FQDD5H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

db.collection("orders")
  .orderBy("created", "desc")
  .onSnapshot(snapshot => {
    const ordersDiv = document.getElementById("orders");
    ordersDiv.innerHTML = "";

    snapshot.forEach(doc => {
      const order = doc.data();
      ordersDiv.innerHTML += `
        <div>
          <p><b>Status:</b> ${order.status}</p>
          <p>${order.items.map(i => i.name).join(", ")}</p>
          <hr>
        </div>
      `;
    });
  });
