document.write('<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>');

function showLoading(stt) {
    Swal.fire({
      title: "Loading..",
      text: stt,
      icon: "info"
    });
  
}
function showSuccess(stt) {
    Swal.fire({
      title: "Success.",
      text: stt,
      icon: "success"
    });

}
function showError(stt){
  Swal.fire({
    title: "Error.",
    text: stt,
    icon: "error"
  });
}
function redirect(uri) {
   window.location.href = uri;
}
