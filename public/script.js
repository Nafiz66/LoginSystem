
// accounts = [];
// loadAccounts();


// function login(){
//     const username = document.getElementById("username").value;
//     const password = document.getElementById("password").value;

    
//     const account = accounts.find(acc => acc.username === username && acc.password === password);
//     if(account){
//         alert("Login erfolgreich!");
//         sessionStorage.setItem("loggedInUser", username);
//         window.location.href = "portal.html";
//     } else {
//         alert("Ungültiger Benutzername oder Passwort.");
//     }

// }

// function createAccount(){
//     const username = document.getElementById("username").value;
//     const password = document.getElementById("password").value;
//     const email = document.getElementById("email").value;

//     if(username && password && email){
//         const newAccount = {
//             username: username,
//             password: password,
//             email: email
//         };

//         accounts.push(newAccount);
//         saveAccounts();
//         alert("Konto erfolgreich erstellt! Sie können sich jetzt anmelden.");
//         window.location.href = "index.html";
//     }
//     else {
//         alert("Bitte füllen Sie alle Felder aus.");
//     }
// }

// function saveAccounts(){
//     localStorage.setItem("accounts", JSON.stringify(accounts));
// }

// function loadAccounts(){
//     const savedAccounts = localStorage.getItem("accounts");
//     if(savedAccounts){
//         accounts = JSON.parse(savedAccounts);
//     }
// }

// function redirectIfNotLoggedIn(){
//     const loggedInUser = sessionStorage.getItem("loggedInUser");
//     if(!loggedInUser){
//         alert("Bitte melden Sie sich an, um fortzufahren.");
//         window.location.href = "index.html";
//     }
//     else{
//         document.getElementsByTagName("h2")[0].innerText = `Willkommen, ${loggedInUser}!`;
//     }
// }