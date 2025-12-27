var hotelImages = [
  ['images/grand.jpeg', 'images/grand2.jpg', 'images/grand3.jpeg'],
  ['images/Hilton.jpeg', 'images/Hilton2.jpg', 'images/Hilton3.jpg'],
  ['images/Sunrise.jpeg', 'images/Sunrise2.jpg', 'images/Sunrise3.jpeg'],
  ['images/pickalbatros.jpg', 'images/pickalbatros2.jpg', 'images/pickalbatros3.jpg']
];

var currentHotelIndex = -1;
var currentImageIndex = 0;

function showHotelImages(hotelIndex) {
  currentHotelIndex = hotelIndex;
  currentImageIndex = 0;
  showFullImage(hotelIndex, 0);
}

function showFullImage(hotelIndex, imageIndex) {
  currentHotelIndex = hotelIndex;
  currentImageIndex = imageIndex;
  var fullImage = document.getElementById('fullImage');
  fullImage.src = hotelImages[hotelIndex][imageIndex];
  document.querySelector('.full-image-overlay').style.display = 'flex';
}

function closeFullImage() {
  document.querySelector('.full-image-overlay').style.display = 'none';
}

function prevImage(event) {
  event.stopPropagation();
  currentImageIndex--;
  if (currentImageIndex < 0) {
    currentImageIndex = hotelImages[currentHotelIndex].length - 1;
  }
  var fullImage = document.getElementById('fullImage');
  fullImage.src = hotelImages[currentHotelIndex][currentImageIndex];
}

function nextImage(event) {
  event.stopPropagation();
  currentImageIndex++;
  if (currentImageIndex >= hotelImages[currentHotelIndex].length) {
    currentImageIndex = 0;
  }
  var fullImage = document.getElementById('fullImage');
  fullImage.src = hotelImages[currentHotelIndex][currentImageIndex];
}
