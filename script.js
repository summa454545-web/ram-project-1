const form = document.getElementById("loginForm");
const errorDiv = document.getElementById("error");

form.addEventListener("submit", function (e) {
  if (!form.username.value || !form.password.value) {
    e.preventDefault();
    errorDiv.textContent = "பயனர் பெயர் மற்றும் கடவுச்சொல் தேவை.";
    errorDiv.style.display = "block";
  }
});
