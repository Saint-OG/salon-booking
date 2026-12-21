const SUPABASE_URL = "https://fitcyaacuinxyawnsnpx.supabase.co";
const SUPABASE_KEY = "sb_publishable_222iafmx0OAqgH7aWVHOFw_duT1BIt2";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    loginMessage.textContent = "Login failed: " + error.message;
    return;
  }

    loginMessage.textContent = "Logged in as " + data.user.email;
    loginForm.hidden = true;
    document.getElementById("dashboard").hidden = false;
    loadBookings();
    loadStaffFilter();
    
});

async function loadBookings() { 
  const list = document.getElementById("bookings-list");
  list.textContent = "Loading...";

  const staffFilter = document.getElementById("staff-filter").value;

let query = supabaseClient
  .from("bookings")
  .select("*, staff(name)")
  .order("booking_date", { ascending: true });

if (staffFilter) {
  query = query.eq("staff_id", staffFilter);
}

const { data, error } = await query;

  if (error) {
    list.textContent = "Could not load bookings: " + error.message;
    return;
  }

  list.textContent = "";

  if (data.length === 0) {
    list.textContent = "No bookings yet.";
    return;
  }

  for (const booking of data) {
  const item = document.createElement("div");
item.className = "booking-card";

const info = document.createElement("p");
info.textContent = `${booking.name} (${booking.phone})`;

const details = document.createElement("p");
details.textContent = `${booking.service} on ${booking.booking_date} at ${booking.booking_time}`;

const status = document.createElement("span");
status.textContent = booking.status;
status.className = "status " + booking.status;

const barber = document.createElement("p");
barber.textContent = `Barber: ${booking.staff ? booking.staff.name : "Not assigned"}`;

item.append(info, details, status, barber);

  if (booking.status === "pending") {
    const confirmBtn = document.createElement("button");
    confirmBtn.textContent = "Confirm";
    confirmBtn.addEventListener("click", () => updateStatus(booking.id, "confirmed"));

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => updateStatus(booking.id, "cancelled"));

    item.append(confirmBtn, cancelBtn);
  }

  if (booking.status === "confirmed") {
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => updateStatus(booking.id, "cancelled"));

    item.append(cancelBtn);
  }

  if (booking.status === "cancelled") {
    const confirmBtn = document.createElement("button");
    confirmBtn.textContent = "Confirm";
    confirmBtn.addEventListener("click", () => updateStatus(booking.id, "confirmed"));

    item.append(confirmBtn);
  }

  list.append(item);

  }
}

async function loadStaffFilter() {
  const staffSelect = document.getElementById("staff-filter");

  const { data, error } = await supabaseClient
    .from("staff")
    .select("id, name, specialty")
    .order("name");

  if (error) {
  console.log(error);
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

async function updateStatus(id, newStatus) {
  const { error } = await supabaseClient
    .from("bookings")
    .update({ status: newStatus })
    .eq("id", id);

  if (error) {
    alert("Could not update: " + error.message);
    return;
  }

  loadBookings();
}

document.getElementById("logout-button").addEventListener("click", async function () {
  await supabaseClient.auth.signOut();
  location.reload();
});

document.getElementById("staff-filter").addEventListener("change", loadBookings);