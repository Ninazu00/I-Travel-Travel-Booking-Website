  //Welcome to the worst code you'll ever see!
// This is a comment
document.addEventListener('DOMContentLoaded', function() {
  const roomsList = document.getElementById('rooms-list');

  const roomsData = [
    { id: 1, name: 'Standard Room', price: 100, image: 'https://cf.bstatic.com/xdata/images/hotel/max1280x900/26492988.jpg?k=91ba405327f7849c86343ec6d9b64c4b0969775afe8589d40c8688b7705b4095&o=&hp=1' },
    { id: 2, name: 'Deluxe Suite', price: 200, image: 'https://cf.bstatic.com/xdata/images/hotel/max1280x900/26492906.jpg?k=c9afdacde608e712a73c7c31fc3ce6750a6e590cfe98d7e1f62f944d7bbab468&o=&hp=1' },

    { id: 3, name: 'Super Deluxe Suite', price: 250, image: 'https://cf.bstatic.com/xdata/images/hotel/max1280x900/26490146.jpg?k=b47cf07fdf6b586a7335516ae84b112b4901814f059c3e47936356182a0f8f88&o=&hp=1' },
  ];
  roomsData.forEach(room => {
    const roomCard = document.createElement('div');
    roomCard.classList.add('room-card');

    const roomLink = document.createElement('a');
    roomLink.href = '#' + room.id;

    const roomImage = document.createElement('img');
    roomImage.classList.add('room-image');
    roomImage.src = room.image;
    roomImage.alt = room.name;

    const roomDetails = document.createElement('div');
    roomDetails.classList.add('room-details');

    const roomName = document.createElement('h3');
    roomName.textContent = room.name;

    const roomPrice = document.createElement('p');
    roomPrice.classList.add('room-price');
    roomPrice.textContent = `$${room.price} per night`;

    roomDetails.appendChild(roomName);
    roomDetails.appendChild(roomPrice);

    roomLink.appendChild(roomImage);
    roomLink.appendChild(roomDetails);

    roomCard.appendChild(roomLink);

    roomsList.appendChild(roomCard);
  });
});