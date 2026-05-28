function login(){

  let username =
      document.getElementById("username").value;

  let password =
      document.getElementById("password").value;

  // Login check

  if(username === "admin" &&
     password === "1234"){

      alert("Login Successful ✅");

      // Open home page

      window.location.href = "index.html";
  }

  else{

      alert("Wrong Username or Password ❌");
  }

}