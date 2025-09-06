// Mobile menu toggle
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Handle complaint form
document.addEventListener("DOMContentLoaded", () => {
  const complaintForm = document.getElementById("complaintForm");
  const complaintSuccess = document.getElementById("complaintSuccess");

  complaintForm.addEventListener("submit", (e) => {
    e.preventDefault();
    complaintSuccess.innerText = "✅ Thank you! Your complaint has been submitted.";
    complaintForm.reset();
  });
});

// Paystack (already in your booking.js, not repeated here)
