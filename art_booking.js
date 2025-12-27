document.addEventListener('DOMContentLoaded', function() {
  const data = [{
      name: "Decipher Ancient Secrets: Hieroglyphics Workshop",
      desc: "Delve into the captivating world of ancient Egypt in our hands-on hieroglyphics workshop! Join us for an immersive experience where you'll uncover the fascinating writing system that adorned the walls of temples and tombs. Gain insights into the symbolic language of pharaohs and priests, and try your hand at deciphering these ancient characters. Perfect for families, history buffs, and anyone intrigued by the enigmatic civilization of Egypt. Don't miss this chance to explore a unique aspect of ancient culture!",
      row1: "10:00 AM > 8:00 PM",
      row2: "3:00 PM > 11:00 PM",
      imgsrc: "images/hieroglyphics_workshop.jpg",
      imgalt: "Decipher Ancient Secrets: Hieroglyphics Workshop",
      egyprice: "25 L.E.",
      price: "250 L.E."
    },
    {
      name: "Secrets of the Pharaoh's Boat: Unveiling a Hidden Wonder",
      desc: "Step back in time and marvel at the magnificence of ancient Egypt at the \"Secrets of the Pharaoh's Boat\" exhibition. This extraordinary showcase unveils a newly discovered funerary boat, providing a window into the intricate burial rituals of pharaohs, allowing visitors to delve into the depths of ancient history and culture.",
      row1: "11:00 AM > 6:00 PM",
      row2: "12:00 PM > 8:00 PM",
      imgsrc: "images/pharaonic_boat_exhibition.jpg",
      imgalt: "Secrets of the Pharaoh's Boat: Unveiling a Hidden Wonder",
      egyprice: "30 L.E.",
      price: "300 L.E."
    },
    {
      name: "Master the Art of Egyptian Mummy Portraiture",
      desc: "Unleash your inner Egyptian artist by diving into the world of mummy portrait painting in this captivating masterclass. Explore the techniques, colors, symbolism, and materials used by ancient Egyptians to create these enduring works of art. All skill levels are welcome to participate in this insightful journey into the artistry of ancient Egypt.",
      row1: "8:00 AM > 4:00 PM",
      row2: "10:00 AM > 9:00 PM",
      imgsrc: "images/mummy_portrait_painting.jpg",
      imgalt: "Master the Art of Egyptian Mummy Portraiture",
      egyprice: "35 L.E.",
      price: "350 L.E."
    },
    {
      name: "Design Your Own Cartouche: A Personalized Egyptian Experience",
      desc: "Immerse yourself in the art of ancient Egypt as you craft your personalized cartouche in our hands-on jewelry-making workshop. Discover the significance of these nameplates and adorn yours with hieroglyphs that spell out your name. This one-of-a-kind experience offers a blend of history and creativity, making it a memorable souvenir or a thoughtful gift for someone special. Join us and create your own piece of ancient Egyptian-inspired jewelry!",
      row1: "9:00 AM > 12:00 PM",
      row2: "10:00 AM > 8:00 PM",
      imgsrc: "images/cartouche_jewelry_workshop.jpg",
      imgalt: "Design Your Own Cartouche: A Personalized Egyptian Experience",
      egyprice: "20 L.E.",
      price: "200 L.E."
    },
    {
      name: "Experience the Art of Egyptian Textile Weaving",
      desc: "Step back in time and observe the ancient practice of Egyptian textile weaving. Delve into the traditional techniques and materials used to produce vivid tapestries, garments, and burial cloths. This demonstration offers a glimpse into the craftsmanship and artistry of ancient Egypt.",
      row1: "8:00 AM > 6:00 PM",
      row2: "1:00 PM > 6:00 PM",
      imgsrc: "images/Qaitbay.jpg",
      imgalt: "Qaitbay Citadel",
      egyprice: "15 L.E.",
      price: "150 L.E."
    }
  ];

   const params = window.location.search;
    const id = params.split("=")[1];


    date.min = new Date().toISOString().split("T")[0];
    date.value = new Date().toISOString().split("T")[0];

    art_booking_name.innerHTML = data[id].name;
    art_booking_desc.innerHTML = data[id].desc;
    row1.innerHTML = data[id].row1;
    row2.innerHTML = data[id].row2;
    row3.innerHTML = data[id].egyprice;
    row4.innerHTML = data[id].price;
    bsite_img.src = data[id].imgsrc;
    bsite_img.alt = data[id].imgalt;
  });

    document.getElementById('art_form_container').addEventListener('submit', function(event) {
        event.preventDefault();

       
        var formData = new FormData(this);
        var formDataObject = {};
        formData.forEach(function(value, key){
            formDataObject[key] = value;
        });

        
        console.log(formDataObject);

        
    });
