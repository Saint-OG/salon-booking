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
});