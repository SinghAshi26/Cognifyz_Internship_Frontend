function changeBackground() {
  document.body.style.backgroundColor = "#d1f0f7";
}
// API Fetch for Task 5
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => {
    const apiDiv = document.getElementById("api-data");
    apiDiv.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.body}</p>
    `;
  })
  .catch(error => {
    console.error("Error fetching API:", error);
  });


// Form validation for Task 6
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const errorPara = document.getElementById("form-error");

  if (name === "" || email === "") {
    errorPara.textContent = "Please fill out all fields.";
    return false;
  }

  errorPara.textContent = ""; // Clear error
  alert("Form submitted successfully!");
  return true;
}
