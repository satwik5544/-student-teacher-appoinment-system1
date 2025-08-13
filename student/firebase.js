// firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyAWX_TKSiEttf3KV2WhZ4119d3ZV4VZ5qE",
  authDomain: "student-and-teacher-appoint.firebaseapp.com",
  projectId: "student-and-teacher-appoint",
  storageBucket: "student-and-teacher-appoint.firebasestorage.app",
  messagingSenderId: "558038372813",
  appId: "1:558038372813:web:e21a929e18109b6a013484"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
