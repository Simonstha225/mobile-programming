import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getDatabase, ref, set, get, update, push, remove } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQC5g868UljrxncCCpcZLleWd1xI11Cds",
  authDomain: "mobile-program-1fcfc.firebaseapp.com",
  databaseURL: "https://mobile-program-1fcfc-default-rtdb.firebaseio.com",
  projectId: "mobile-program-1fcfc",
  storageBucket: "mobile-program-1fcfc.firebasestorage.app",
  messagingSenderId: "686624609403",
  appId: "1:686624609403:web:be06a0e5ec46663ea1bede"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

console.log(db);

let currentEditId = null;


function submitContact() {
  const name    = document.getElementById('contact-name').value;
  const email   = document.getElementById('contact-email').value;
  const message = document.getElementById('contact-message').value;

  const contactsRef = ref(db, 'contacts');
  const newContactRef = push(contactsRef);

  set(newContactRef, {
    name: name,
    email: email,
    message: message
  })
  .then(() => {
    console.log("Contact submitted with ID:", newContactRef.key);
    loadContacts();
  })
  .catch((error) => {
    console.error("Error submitting contact:", error);
  });
}
window.submitContact = submitContact;


function fetchContactForEdit(contactId) {
  const contactRef = ref(db, 'contacts/' + contactId);
  get(contactRef).then((snapshot) => {
    const contact = snapshot.val();
    document.getElementById('contact-name').value    = contact.name;
    document.getElementById('contact-email').value   = contact.email;
    document.getElementById('contact-message').value = contact.message;
    currentEditId = contactId;
    console.log("Loaded contact for editing:", contact);
  });
}
window.fetchContactForEdit = fetchContactForEdit;


function updateContact() {
  const contactRef = ref(db, 'contacts/' + currentEditId);
  update(contactRef, {
    name:    document.getElementById('contact-name').value,
    email:   document.getElementById('contact-email').value,
    message: document.getElementById('contact-message').value
  })
  .then(() => {
    console.log("Contact updated successfully");
    currentEditId = null;
    loadContacts();
  })
  .catch((error) => {
    console.error("Error updating contact:", error);
  });
}
window.updateContact = updateContact;


function deleteContact(contactId) {
  if (!confirm("Delete this contact message?")) {
    return;
  }

  const contactRef = ref(db, 'contacts/' + contactId);
  remove(contactRef)
    .then(() => {
      console.log("Contact deleted successfully");

      if (currentEditId === contactId) {
        currentEditId = null;
        document.getElementById('contact-name').value = "";
        document.getElementById('contact-email').value = "";
        document.getElementById('contact-message').value = "";
      }

      loadContacts();
    })
    .catch((error) => {
      console.error("Error deleting contact:", error);
    });
}
window.deleteContact = deleteContact;


function loadContacts() {
  const contactsRef = ref(db, 'contacts');
  get(contactsRef).then((snapshot) => {
    const listDiv = document.getElementById('contacts-list');
    listDiv.innerHTML = "";

    snapshot.forEach((childSnapshot) => {
      const id      = childSnapshot.key;
      const contact = childSnapshot.val();

      const p = document.createElement('p');
      p.innerHTML =
        "Name: " + contact.name + " | " +
        "Email: " + contact.email + " | " +
        "Message: " + contact.message +
        " <button onclick=\"fetchContactForEdit('" + id + "')\">Edit</button>" +
        " <button onclick=\"deleteContact('" + id + "')\">Delete</button>";

      listDiv.appendChild(p);
    });
  });
}
window.loadContacts = loadContacts;


loadContacts();
