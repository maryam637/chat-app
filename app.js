 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
 import{getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup,signOut}
 from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getDatabase, ref, update, remove } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";


  const firebaseConfig = {
    apiKey: "AIzaSyBAGbLy2Uk0Xw_AXUQWHWfyEZmQxJMdOBY",
    authDomain: "authation-app.firebaseapp.com",
    projectId: "authation-app",
    storageBucket: "authation-app.firebasestorage.app",
    messagingSenderId: "546465460973",
    appId: "1:546465460973:web:b6b979ea82d179694852e4",
    measurementId: "G-HKYLD7FVYZ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getDatabase(app);


if (window.location.pathname === "/index.html" || window.location.pathname === "/") {
  document.getElementById('signup')?.addEventListener('click', ()=>{
   const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    createUserWithEmailAndPassword(auth, email, password)
      .then(()=>{
        alert('SignUp Successful!');
        window.location.href = 'user.html';
      })
      .catch((error)=>{
       alert(error.message);
      });
  });
  document.getElementById('login')?.addEventListener('click', ()=>{
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    signInWithEmailAndPassword(auth, email, password)
      .then(()=>{
       alert('Login Successful!');
        window.location.href = 'user.html';
    })
     .catch((error)=>{
       alert(error.message);
     });
  });
document.getElementById('google-btn')?.addEventListener('click', ()=>{
   signInWithPopup(auth, provider)
      .then(()=>{
        alert('Login Successfully');
        window.location.href = 'user.html';
      })
      .catch((error)=>{
        alert(error.message);
      });
  });
} else if (window.location.pathname === "/user.html") {
  document.getElementById('user-btn')?.addEventListener('click', ()=>{
    window.location.href = 'chat.html';
 });
} else if (window.location.pathname === "/user.html") {
  document.getElementById('user-btn')?.addEventListener('click', ()=>{
    window.location.href = 'chat.html';
  });
} 
else if (window.location.pathname === "/chat.html") {
  document.getElementById('logout')?.addEventListener('click', ()=>{
  signOut(auth)
     .then(()=>{
       alert('Logout Successfully');
        window.location.href = 'index.html';
      })
      .catch((error)=>{
        alert(error.message);
    });
  });
}
function renderMessage(id, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message");
  msgDiv.innerHTML = `
    <p>${text}</p>
    <div class="msg-actions">
      <button class="edit" onclick="editMessage('${id}', '${text}')">✏️</button>
      <button class="delete" onclick="deleteMessage('${id}')">🗑️</button>
    </div>
  `;
  document.getElementById("messages").appendChild(msgDiv);
}

window.editMessage = function(id, oldText) {
  const newText = prompt("Edit your message:", oldText);
  if (newText && newText.trim() !== "") {
    // Update message in Firebase
    update(ref(db, "messages/" + id), { text: newText });
  }
};

window.deleteMessage = function(id) {
  if (confirm("Delete this message?")) {
    remove(ref(db, "messages/" + id));
  }
};

// Make sendMessage globally accessible
window.sendMessage = function () {
let username = document.getElementById("username").value;
let message = document.getElementById("message").value;
if (username === "" || message === "") return;
// Push message to Firebase
push(ref(db, "messages"), {
name: username,
text: message
});
document.getElementById("message").value = ""; // Clear input
};
// Function to listen for new messages
onChildAdded(ref(db, "messages"), function(snapshot) {
let data = snapshot.val();
let messageBox = document.getElementById("messages");
let msgElement = document.createElement("p");
msgElement.textContent = data.name + ": " + data.text;
messageBox.appendChild(msgElement);
messageBox.scrollTop = messageBox.scrollHeight; 
});