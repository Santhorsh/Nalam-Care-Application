// Doctor data
const doctors = [
    {
      name: "Dr. Anika Sharma",
      date: "2025-08-12",
      time: "10:00 AM - 1:00 PM",
      img: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Dr. Rohan Singh",
      date: "2025-08-13",
      time: "2:00 PM - 5:00 PM",
      img: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Dr. Priya Nair",
      date: "2025-08-14",
      time: "9:00 AM - 12:00 PM",
      img: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Dr. Aditya Mehta",
      date: "2025-08-15",
      time: "3:00 PM - 6:00 PM",
      img: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "Dr. Neha Kapoor",
      date: "2025-08-16",
      time: "11:00 AM - 2:00 PM",
      img: "https://i.pravatar.cc/150?img=5",
    },
  ];
  
  // Get the container
  const doctorList = document.getElementById("doctor-list");
  
  // Render doctor cards
  doctors.forEach((doc) => {
    const card = document.createElement("div");
    card.classList.add("doctor-card");
  
    card.innerHTML = `
      <img src="${doc.img}" alt="${doc.name}" />
      <p><strong>${doc.name}</strong></p>
      <p>Available Date: ${doc.date}</p>
      <p>Available Time: ${doc.time}</p>
      <a href="#">Schedule</a>
    `;
  
    doctorList.appendChild(card);
  });
  