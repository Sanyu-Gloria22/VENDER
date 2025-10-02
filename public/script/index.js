document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("products-form");
  const clearBtn = document.getElementById("clearBtn");
  const title = form.querySelector("h6");

  // Function to create error message
  const showError = (input, message) => {
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains("error-msg")) {
      error = document.createElement("div");
      error.className = "error-msg text-danger small mt-1";
      input.parentNode.appendChild(error);
    }
    error.textContent = message;
  };

  // Function to remove all error messages
  const clearErrors = () => {
    form.querySelectorAll(".error-msg").forEach(err => err.remove());
  };

  // Function to show success message
  const showSuccess = (message) => {
    let success = document.createElement("div");
    success.className = "success-msg p-2 mb-2 text-white";
    success.style.backgroundColor = "green";
    success.textContent = message;
    title.insertAdjacentElement("afterend", success);
    setTimeout(() => success.remove(), 3000);
  };

  form.addEventListener("submit", (e) => {
    clearErrors();

    let valid = true;
    form.querySelectorAll("input").forEach(input => {
      if (!input.value.trim()) {
        showError(input, "Invalid field");
        valid = false;
      }
    });

    if (!valid) {
      // stop submission only if validation fails
      e.preventDefault();
    } else {
      // let it submit normally to backend
      showSuccess("Product has been added successfully!");
    }
  });

  clearBtn.addEventListener("click", () => {
    form.reset();
    clearErrors();
  });
});
