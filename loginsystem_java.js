function toggleLabel(input) {
    const label = document.getElementById(input.id + "Label");
    if (input.value.trim() !== "") {
      label.style.display = "none";
    } else {
      label.style.display = "block";
    }
  }
  
  document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
  
    if (username === "Scarameow" && password === "Iamnotscared123") {
      alert("Login successful");
  
      window.location.href = "dashboard1.html";
  
    } else {
      alert("Invalid username or password. Please try again.");
    }
  });