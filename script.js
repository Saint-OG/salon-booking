const SUPABASE_URL = "https://fitcyaacuinxyawnsnpx.supabase.co";
const SUPABASE_KEY = "sb_publishable_222iafmx0OAqgH7aWVHOFw_duT1BIt2";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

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
    });
    error = result.error;
}   catch (e) {
    error = e;
}

if (error) {
  console.log(error);
  alert("Sorry, we couldn't save your booking. Please try again.");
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