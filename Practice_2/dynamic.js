// 1. Add Comments Section
  document.getElementById("postComment").addEventListener("click", () => {
    const input = document.getElementById("commentInput");
    if (!input.value.trim()) return;
    const li = document.createElement("li");
    li.textContent = input.value;
    li.className = "p-2 bg-gray-100 rounded";
    document.getElementById("commentsList").appendChild(li);
    input.value = "";
  });

  // 2. Remove List Items
  document.querySelectorAll(".remove").forEach(btn => {
    btn.addEventListener("click", e => {
      e.target.parentElement.remove();
    });
  });

  // 3. Create Star Rating
  const stars = document.querySelectorAll(".star");
  stars.forEach((star, index) => {
    star.addEventListener("click", () => {
      stars.forEach((s, i) => {
        s.classList.toggle("text-yellow-400", i <= index);
        s.classList.toggle("text-gray-400", i > index);
      });
    });
  });

  // 4. Dynamic Table Rows
  document.getElementById("addExpense").addEventListener("click", () => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="border p-2"><input type="date" class="w-full border rounded p-1"></td>
      <td class="border p-2"><input type="text" class="w-full border rounded p-1"></td>
      <td class="border p-2"><input type="number" class="w-full border rounded p-1"></td>
    `;
    document.getElementById("expenseTable").appendChild(tr);
  });

  // 5. Tag Input System
  const tagInput = document.getElementById("tagInput");
  const tagContainer = document.getElementById("tagContainer");
  tagInput.addEventListener("keydown", e => {
    if (e.key === "Enter" && tagInput.value.trim()) {
      const span = document.createElement("span");
      span.className = "tag bg-blue-200 text-blue-800 px-2 py-1 rounded flex items-center space-x-1";
      span.textContent = tagInput.value;
      const closeBtn = document.createElement("span");
      closeBtn.className = "close-btn cursor-pointer text-red-500 ml-2";
      closeBtn.textContent = "×";
      closeBtn.addEventListener("click", () => span.remove());
      span.appendChild(closeBtn);
      tagContainer.appendChild(span);
      tagInput.value = "";
      e.preventDefault();
    }
  });

  // 6. Active Navigation Menu
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("border-b-2", "border-blue-500"));
      link.classList.add("border-b-2", "border-blue-500");
    });
  });

  // 7. Progress Bar Updater
  let progress = 0;
  document.getElementById("completeLesson").addEventListener("click", () => {
    if (progress < 100) progress += 10;
    document.getElementById("progressBar").style.width = progress + "%";
  });

  // 8. Hide/Show Password
  document.getElementById("togglePassword").addEventListener("click", () => {
    const pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
  });

  // 9. Dropdown Menu
  const avatar = document.getElementById("avatar");
  const dropdownMenu = document.getElementById("dropdownMenu");
  avatar.addEventListener("click", () => {
    dropdownMenu.classList.toggle("hidden");
  });
  document.addEventListener("click", e => {
    if (!avatar.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.add("hidden");
    }
  });

  // 10. Alert Notification
  document.getElementById("sendMessage").addEventListener("click", () => {
    const alertBox = document.getElementById("alert");
    alertBox.classList.remove("hidden");
    setTimeout(() => alertBox.classList.add("hidden"), 3000);
  });