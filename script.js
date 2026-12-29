const SALON_NUMBER = "2347038484729"; 

const form = document.getElementById("booking-form");

const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  const time = document.getElementById("time").value;
  const staffId = document.getElementById("staff").value;
    
  const submitButton = form.querySelector("button");
  submitButton.disabled = true;
  submitButton.textContent = "Saving...";

  let error;
  try {
    const result = await supabaseClient.from("bookings").insert({
        name: name,
        phone: phone,
        service: service,
        booking_date: date,
        booking_time: time,
        staff_id: staffId,
    });
    error = result.error;
}   catch (e) {
    error = e;
}

if (error) {
  console.log(error);
  if (error.code === "23505") {
  alert("Sorry, that barber is already booked at that time. Please pick another time or barber.");
} else {
  alert("Sorry, we couldn't save your booking. Please try again.");
}
  submitButton.disabled = false;
  submitButton.textContent = "Book now";
return;
}

submitButton.disabled = false;
submitButton.textContent = "Book now";

const message = `Hello! I'd like to book a ${service} on ${date} at ${time}. My name is ${name}.`;

const link = "https://wa.me/" + SALON_NUMBER + "?text=" + encodeURIComponent(message);

const confirmation = document.getElementById("confirmation");
confirmation.textContent = "";

const note = document.createElement("p");
note.textContent = `Almost done, ${name}! Tap the button to confirm on WhatsApp.`;

const button = document.createElement("a");
button.href = link;
button.textContent = "Confirm on WhatsApp";
button.className = "whatsapp-button";
button.target = "_blank";

confirmation.append(note, button);
});

async function loadStaff() {
  const staffSelect = document.getElementById("staff");

  const { data, error } = await supabaseClient
    .from("staff")
    .select("id, name, specialty")
    .order("name");

  if (error) {
    staffSelect.innerHTML = "";
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Could not load barbers";
    staffSelect.append(option);
    return;
  }

  staffSelect.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = "Choose a barber";
  staffSelect.append(first);

  for (const person of data) {
    const option = document.createElement("option");
    option.value = person.id;
    option.textContent = `${person.name} (${person.specialty})`;
    staffSelect.append(option);
  }
}

async function loadServices() {
  const servicesSelect = document.getElementById("service");

  const { data, error } = await supabaseClient
    .from("services")
    .select("id, name, price")
    .order("id");

  if (error) {
    console.log(error)
    servicesSelect.innerHTML = "";
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Could not load services";
    servicesSelect.append(option);
    return;
  }

  servicesSelect.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = "Choose a service";
  servicesSelect.append(first);

  for (const service of data) {
    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = `${service.name}  (₦${service.price})`;
    servicesSelect.append(option);
  }
}

loadStaff();
loadServices(); 