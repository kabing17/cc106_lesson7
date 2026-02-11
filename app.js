// ===============================
// STEP 9: Firebase Configuration
// ===============================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
getFirestore,
doc,
setDoc,
getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyD32QszhA5HotGsupMfhLS7BIkbFvB0pwA",
authDomain: "cc106-5bfbe.firebaseapp.com",
projectId: "cc106-5bfbe",
storageBucket: "cc106-5bfbe.firebasestorage.app",
messagingSenderId: "576960038295",
appId: "1:576960038295:web:65203ac98d80c63b7ff0d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ===============================
// STEP 10: Register User
// ===============================
window.registerUser = function () {
const firstName = document.getElementById("firstName").value;
const lastName = document.getElementById("lastName").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

createUserWithEmailAndPassword(auth, email, password)
.then((userCredential) => {
const user = userCredential.user;

return setDoc(doc(db, "users", user.uid), {
firstName: firstName,
lastName: lastName,
email: email,
createdAt: new Date()
});
})
.then(() => {
alert("Registration successful!");
window.location.href = "index.html";
})
.catch((error) => {
alert(error.message);
});
};

// ===============================
// STEP 11: Login User
// ===============================
window.loginUser = function () {
const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;

signInWithEmailAndPassword(auth, email, password)
.then(() => {
alert("Login successful!");
window.location.href = "dashboard.html";
})
.catch((error) => {
alert(error.message);
});
};

// ===============================
// STEP 12: Dashboard – Show User Info
// ===============================
onAuthStateChanged(auth, async (user) => {
if (user && document.getElementById("userInfo")) {
const docRef = doc(db, "users", user.uid);
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
const data = docSnap.data();
document.getElementById("userInfo").innerHTML = `

Name: ${data.firstName} ${data.lastName}

Email: ${data.email}

`;
}
} else if (!user && window.location.pathname.includes("dashboard.html")) {
window.location.href = "index.html";
}
});

// ===============================
// Logout User
// ===============================
window.logoutUser = function () {
signOut(auth).then(() => {
alert("Logged out successfully!");
window.location.href = "index.html";
});
};