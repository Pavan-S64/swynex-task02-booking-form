document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let service_id = document.getElementById("service_id").value.trim();
  let name = document.getElementById("name").value.trim();
  let duration_min = document.getElementById("duration_min").value.trim();
  let price = document.getElementById("price").value.trim();
  let available_slot = document.getElementById("available_slot").value.trim();

  document.getElementById("error_service_id").innerText = "";
  document.getElementById("error_name").innerText = "";
  document.getElementById("error_duration_min").innerText = "";
  document.getElementById("error_price").innerText = "";
  document.getElementById("error_available_slot").innerText = "";
  document.getElementById("result").innerText = "";

  let isValid = true;

  // 1. Service ID check
  if (service_id === "") {
    document.getElementById("error_service_id").innerText = "Service ID is required. Example: SERVICE-0001";
    isValid = false;
  } else if (!/^SERVICE-\d{4}$/.test(service_id)) {
    document.getElementById("error_service_id").innerText = "Service ID must be like SERVICE-0001 (SERVICE- and 4 digits).";
    isValid = false;
  }

  // 2. Name check
  if (name === "") {
    document.getElementById("error_name").innerText = "Name is required. Example: Sample A";
    isValid = false;
  } else if (!["Sample A", "Sample B", "Sample C"].includes(name)) {
    document.getElementById("error_name").innerText = "Name must be Sample A, Sample B, or Sample C.";
    isValid = false;
  }

  // 3. Duration check
  if (duration_min === "") {
    document.getElementById("error_duration_min").innerText = "Duration is required. Example: 84";
    isValid = false;
  } else if (Number(duration_min) < 1 || Number(duration_min) > 120) {
    document.getElementById("error_duration_min").innerText = "Duration must be between 1 and 120 minutes. Example: 84";
    isValid = false;
  }

  // 4. Price check
  if (price === "") {
    document.getElementById("error_price").innerText = "Price is required. Example: 306";
    isValid = false;
  } else if (Number(price) <= 0) {
    document.getElementById("error_price").innerText = "Price must be above 0. Example: 306";
    isValid = false;
  }

  // 5. Available slot check
  if (available_slot === "") {
    document.getElementById("error_available_slot").innerText = "Available slot is required. Example: 11:00";
    isValid = false;
  } else if (!["09:00", "11:00", "15:30"].includes(available_slot)) {
    document.getElementById("error_available_slot").innerText = "Slot must be 09:00, 11:00, or 15:30.";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("result").innerText = "Booking successful for " + service_id + " (" + name + ") at " + available_slot;
  }
});