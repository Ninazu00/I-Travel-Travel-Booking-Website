function success() {


var form = document.getElementById("x");
function submitForm(event) {
  window.location.href = "sports.html";
  Swal.fire({
    title: "Good job!",
    text: "You have logged in.",
    icon: "success"
  }); ("success");


  event.preventDefault();
  setTimeout(function () {
    Swal.fire({
      title: "Good job!",
      text: "You had done .",
      icon: "success"
    });
  }, 2000)
}


//Calling a function during form submission.
form.addEventListener('submit', submitForm);
}