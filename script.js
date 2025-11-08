function showCourseDetails() {
  const course = document.getElementById("buyCourse").value;
  const detailsBox = document.getElementById("courseDetails");

  let details = "";

  if (course === "Polytechnic Diploma") {
    details = "<div class='p-3 bg-light rounded'><h3>Polytechnic Diploma</h3><p>3-year skill-based technical program. <br> <b>Price:</b> ₹15,000</p></div>";
  } else if (course === "B.Sc") {
    details = "<div class='p-3 bg-light rounded'><h3>B.Sc</h3><p>3-year undergraduate science program in various fields. <br> <b>Price:</b> ₹25,000</p></div>";
  } else if (course === "Commerce") {
    details = "<div class='p-3 bg-light rounded'><h3>Commerce</h3><p>Commerce and business-oriented stream after 12th. <br> <b>Price:</b> ₹20,000</p></div>";
  } else {
    details = "";
  }

  detailsBox.innerHTML = details;
}

function toggleMenu() {
  // This is no longer needed as Bootstrap's JS handles the menu
  // You can safely remove this function if you're only using Bootstrap
}

function showError(i, m) {
  alert(m);
  if (i && typeof i.focus === "function") i.focus();
  return false;
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
}

// UPDATED: Strict 10-digit check (only numbers)
function isPhone(v) {
  return /^[0-9]{10}$/.test(v);
}

function strongPassword(v) {
  return /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(v);
}

function handleLogin(e) {
  e.preventDefault();
  var f = e.target, email = f.querySelector("#loginEmail") || f.querySelector('input[type="email"]'), pass = f.querySelector("#loginPassword") || f.querySelector('input[type="password"]');
  if (!email || !email.value.trim()) return showError(email, "Email is required");
  if (!isEmail(email.value.trim())) return showError(email, "Enter a valid email");
  if (!pass || !pass.value.trim()) return showError(pass, "Password is required");
  alert("Login successful");
  f.reset();
  return true;
}

function handleRegister(e) {
  e.preventDefault();
  var f = e.target;
  var name = f.querySelector("#regName") || f.querySelector('input[name="Name"]');
  var email = f.querySelector("#regEmail") || f.querySelector('input[type="email"]');
  var pass = f.querySelector("#regPassword") || f.querySelector('input[name="Password"]');
  var confirm = f.querySelector("#regConfirm") || f.querySelector('input[name="Confirm Password"]');
  if (!name || !name.value.trim()) return showError(name, "Name is required");
  if (name.value.trim().length < 2) return showError(name, "Enter a valid name");
  if (!email || !email.value.trim()) return showError(email, "Email is required");
  if (!isEmail(email.value.trim())) return showError(email, "Enter a valid email");
  if (!pass || !pass.value.trim()) return showError(pass, "Password is required");
  if (!strongPassword(pass.value.trim())) return showError(pass, "Password must be 6+ chars with letters and numbers");
  if (!confirm || confirm.value !== pass.value) return showError(confirm, "Passwords do not match");
  alert("Registration successful");
  f.reset();
  return true;
}

function handleContact(e) {
  e.preventDefault();
  var f = e.target;
  var name = f.querySelector("#contactName") || f.querySelector('input[name="Name"]');
  var email = f.querySelector("#contactEmail") || f.querySelector('input[type="email"]');
  var phone = f.querySelector("#contactPhone") || f.querySelector('input[type="tel"]');
  var msg = f.querySelector("#contactMessage") || f.querySelector("textarea");
  if (!name || !name.value.trim()) return showError(name, "Name is required");
  if (!email || !email.value.trim()) return showError(email, "Email is required");
  if (!isEmail(email.value.trim())) return showError(email, "Enter a valid email");
  
  // This validates the phone number *if* one is entered (optional)
  if (phone && phone.value.trim() && !isPhone(phone.value.trim())) return showError(phone, "Enter a 10-digit phone number");
  
  if (!msg || !msg.value.trim()) return showError(msg, "Message is required");
  alert("Message sent");
  f.reset();
  return true;
}

// UPDATED: Made phone number required and added 10-digit validation
function handleBuy(e) {
  e.preventDefault();
  var f = e.target;
  var name = f.querySelector("#buyName");
  var email = f.querySelector("#buyEmail");
  var phone = f.querySelector("#buyPhone");
  var course = f.querySelector("#buyCourse");
  
  if (!name || !name.value.trim()) return showError(name, "Name is required");
  
  if (!email || !email.value.trim()) return showError(email, "Email is required");
  if (!isEmail(email.value.trim())) return showError(email, "Enter a valid email");
  
  // Added required check for phone
  if (!phone || !phone.value.trim()) return showError(phone, "Phone number is required");
  if (!isPhone(phone.value.trim())) return showError(phone, "Enter a valid 10-digit phone number");
  
  if (!course || !course.value.trim()) return showError(course, "Please select a course");
  
  // You would redirect to cart/checkout here
  alert("Purchase successful for: " + course.value);
  f.reset();
  
  // Example of how to redirect (uncomment to use)
  // window.location.href = "cart.html"; 
  return true;
}

document.addEventListener("DOMContentLoaded", function () {
  var lf = document.getElementById("loginForm");
  var rf = document.getElementById("registerForm");
  var cf = document.getElementById("contactForm");
  var bf = document.getElementById("buyForm");
  
  if (lf) lf.addEventListener("submit", handleLogin);
  if (rf) rf.addEventListener("submit", handleRegister);
  if (cf) cf.addEventListener("submit", handleContact);
  if (bf) bf.addEventListener("submit", handleBuy);
});