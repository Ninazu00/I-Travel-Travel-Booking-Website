document.addEventListener('DOMContentLoaded', function() {

  const elementsToHide = document.querySelectorAll('.culture-sites-list');

  const filterButtons = document.querySelectorAll('.fltr-btn');

  const filtername = e => {
    const selected = e.target.getAttribute('data-filter');
    e.preventDefault();
    console.log(selected);
    elementsToHide.forEach(function(element) {
      for (let i = 0; i < element.children.length; i++) {
        const monument = element.children[i];
        if (selected === 'All') {
          monument.style.display = 'block';
        } else {
          if (monument.dataset.filter !== selected) {
            monument.style.display = 'none';
          } else {
            monument.style.display = 'block';
          }
        }
      }
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', filtername);
  });
});