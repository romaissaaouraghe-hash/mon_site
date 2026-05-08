// script.js

function showMessage() {
  document.getElementById("message").innerHTML =
  "Bienvenue dans notre centre de langues !";
}

document.getElementById("registerForm").addEventListener("submit", function(e){

  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let result = document.getElementById("result");

  if(name === "" || email === "" || password === ""){

    result.innerHTML = "Veuillez remplir tous les champs.";
    result.style.color = "red";

  } else {

    result.innerHTML = "Inscription réussie !";
    result.style.color = "green";
  }

});