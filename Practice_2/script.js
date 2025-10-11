// 1. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const allAnswers = document.querySelectorAll('.answer');
      allAnswers.forEach(ans => ans.style.display = "none"); // Hide all
      const nextAnswer = item.nextElementSibling;
      nextAnswer.style.display = nextAnswer.style.display === "block" ? "none" : "block";
    });
  });

 // Shopping Cart Counter
let cartCount = 0;
const cartCountElement = document.getElementById('cartCount');

// Add to Cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartCountElement.textContent = cartCount;
  });
});

// Remove from Cart buttons
document.querySelectorAll('.removed-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    if (cartCount > 0) {
      cartCount--;
      cartCountElement.textContent = cartCount;
    }
  });
});

  

  // 3. Hover Tooltip
  document.querySelectorAll('.product').forEach(prod => {
    prod.addEventListener('mouseenter', () => {
      prod.querySelector('.tooltip').style.display = "block";
    });
    prod.addEventListener('mouseleave', () => {
      prod.querySelector('.tooltip').style.display = "none";
    });
  });

  // 4. Double-Click to Edit
  const todoList = document.getElementById('todoList');
  todoList.addEventListener('dblclick', (e) => {
    if (e.target.tagName === "LI") {
      const originalText = e.target.textContent;
      const input = document.createElement('input');
      input.type = "text";
      input.value = originalText;
      e.target.textContent = "";
      e.target.appendChild(input);
      input.focus();

      input.addEventListener('blur', () => {
        e.target.textContent = input.value;
      });

      input.addEventListener('keydown', (event) => {
        if (event.key === "Enter") {
          e.target.textContent = input.value;
        }
      });
    }
  });

  // 5. Prevent Form Submission
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    const password = document.getElementById('password').value;
    if (password.length < 8) {
      e.preventDefault();
      document.getElementById('error').textContent = "Password must be at least 8 characters.";
    } else {
      document.getElementById('error').textContent = "";
    }
  });