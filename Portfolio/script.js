document
  .getElementById("feedbackForm")
  .addEventListener("submit", function (e) {
    e.preventDefault(); 

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name && email && message) {
      document.getElementById(
        "responseMessage"
      ).textContent = `Thank you, ${name}! Your feedback has been submitted.`;
    } else {
      document.getElementById("responseMessage").textContent =
        "Please fill out all fields.";
    }
  });
