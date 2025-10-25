const doctors = [
    "Dr. Smith - Cardiologist",
    "Dr. John - Neurologist",
    "Dr. Mary - Dermatologist",
    "Dr. Anna - Pediatrician"
];

const hospitals = {
  "City General Hospital": [
    { name: "Dr. Emma Thompson", specialty: "General Physician" },
    { name: "Dr. Kevin Wright", specialty: "General Physician" }
  ],
  "Community Medical Center": [
    { name: "Dr. Lisa Johnson", specialty: "General Physician" },
    { name: "Dr. Raj Patel", specialty: "Family Medicine" }
  ],
  "Regional Health Institute": [
    { name: "Dr. Mark Anderson", specialty: "Cardiologist" },
    { name: "Dr. Sarah Lee", specialty: "Cardiologist" }
  ],
  "Pediatric Care Hospital": [
    { name: "Dr. Anna Brown", specialty: "Pediatrician" },
    { name: "Dr. John Davis", specialty: "Pediatrician" }
  ],
  "Dermacure Clinic": [
    { name: "Dr. Mary White", specialty: "Dermatologist" },
    { name: "Dr. Olivia Green", specialty: "Dermatologist" }
  ]
};


const hospitalCards = document.querySelectorAll(".hospital-card");
const doctorsListDiv = document.getElementById("doctorsList");

hospitalCards.forEach(card => {
  card.addEventListener("click", () => {
    const hospitalName = card.querySelector("h4").textContent;
    showDoctorsForHospital(hospitalName);
  });
});

function showDoctorsForHospital(hospitalName) {
  if (!doctorsListDiv) return;

  doctorsListDiv.innerHTML = ""; // Clear previous list

  const selectedDoctors = hospitals[hospitalName] || [];

  const title = document.createElement("h3");
  title.textContent = `Doctors at ${hospitalName}`;
  doctorsListDiv.appendChild(title);

  if (selectedDoctors.length === 0) {
    doctorsListDiv.innerHTML += "<p>No doctors available currently.</p>";
    return;
  }

  selectedDoctors.forEach(doc => {
    const card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML = `
      <div>
        <strong>${doc.name}</strong><br>
        <small>${doc.specialty}</small>
      </div>
      <button onclick="bookDoctor('${doc.name}', '${doc.specialty}')">Book</button>
    `;
    doctorsListDiv.appendChild(card);
  });
}


function bookDoctor(name, specialty) {
  const booking = { name, specialty, date: new Date().toLocaleDateString() };
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  alert(`Appointment booked with ${name} (${specialty})`);
}

/*const doctorsListDiv = document.getElementById("doctorsList");
if (doctorsListDiv) {
    doctors.forEach(doc => {
        const card = document.createElement("div");
        card.className = "doctor-card";
        card.textContent = doc;
        doctorsListDiv.appendChild(card);
    });
}*/

const doctorSelect = document.getElementById("doctor");
if (doctorSelect) {
    doctors.forEach(doc => {
        const option = document.createElement("option");
        option.value = doc;
        option.textContent = doc;
        doctorSelect.appendChild(option);
    });
}


const bookingForm = document.getElementById("bookingForm");
const bookingsList = document.getElementById("bookingsList");

if (bookingForm) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.forEach(b => addBookingToUI(b));

    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const doctor = document.getElementById("doctor").value;
        const date = document.getElementById("date").value;

        const booking = { name, email, doctor, date };
        bookings.push(booking);
        localStorage.setItem("bookings", JSON.stringify(bookings)); //as for now i prefer local storage in this

        addBookingToUI(booking);

        bookingForm.reset(); // clears after booking (automatically does this )
    });
}

function addBookingToUI(booking) {
    const li = document.createElement("li");
    li.textContent = `${booking.name} booked with ${booking.doctor} on ${booking.date}`;
    bookingsList.appendChild(li);
}
