// 1. Real-time Search Filter
    const search = document.getElementById('search');
    const contacts = document.querySelectorAll('.contact');
    search.addEventListener('input', e => {
      const term = e.target.value.toLowerCase();
      contacts.forEach(c => c.style.display = c.textContent.toLowerCase().includes(term) ? '' : 'none');
    });

    // 2. Checkbox Select All
    const selectAll = document.getElementById('selectAll');
    const emailBoxes = document.querySelectorAll('.email');
    selectAll.addEventListener('change', e => {
      emailBoxes.forEach(chk => chk.checked = e.target.checked);
    });

    // 3. Pizza Size
    const pizza = document.getElementById('pizza');
    const price = document.getElementById('price');
    pizza.addEventListener('change', e => {
      if (e.target.value === 'Small') price.textContent = 'Price: $8.99';
      else if (e.target.value === 'Medium') price.textContent = 'Price: $12.99';
      else if (e.target.value === 'Large') price.textContent = 'Price: $15.99';
    });

    // 4. Range Slider
    const volume = document.getElementById('volume');
    const volValue = document.getElementById('volValue');
    volume.addEventListener('input', e => volValue.textContent = e.target.value);

    // 5. Multi-step Form
    const steps = document.querySelectorAll('.step');
    let currentStep = 0;
    document.getElementById('next').addEventListener('click', () => {
      if (currentStep < steps.length - 1) {
        steps[currentStep].classList.add('hidden');
        steps[++currentStep].classList.remove('hidden');
      }
    });
    document.getElementById('prev').addEventListener('click', () => {
      if (currentStep > 0) {
        steps[currentStep].classList.add('hidden');
        steps[--currentStep].classList.remove('hidden');
      }
    });

    // 6. Modal
    const modalOverlay = document.getElementById('modalOverlay');
    document.getElementById('openModal').onclick = () => modalOverlay.classList.remove('hidden');
    document.getElementById('closeModal').onclick = () => modalOverlay.classList.add('hidden');
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
    });

    // 7. Sortable List
    const taskList = document.getElementById('taskList');
    taskList.addEventListener('click', e => {
      if (e.target.classList.contains('move-up')) {
        const li = e.target.closest('li');
        li.previousElementSibling?.before(li);
      } else if (e.target.classList.contains('move-down')) {
        const li = e.target.closest('li');
        li.nextElementSibling?.after(li);
      }
    });

    // 8. Tabs
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600'));
        tab.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
        contents.forEach(c => c.classList.add('hidden'));
        contents[i].classList.remove('hidden');
      });
    });

    // 9. Copy to Clipboard
    const copyBtn = document.getElementById('copyBtn');
    const codeSnippet = document.getElementById('codeSnippet');
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(codeSnippet.textContent);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => copyBtn.textContent = 'Copy Code', 2000);
    };

    // 10. Infinite Scroll
    const feed = document.getElementById('feed');
    const loading = document.getElementById('loading');
    const endMessage = document.getElementById('endMessage');
    let postCount = 0;
    const MAX_POSTS = 50;

    // Function to create a post card
    function createPost(id) {
      const post = document.createElement('div');
      post.className = 'bg-white p-4 rounded-lg shadow';
      post.innerHTML = `
        <h2 class="font-bold text-lg mb-2">Post #${id}</h2>
        <p class="text-gray-700">This is some content for post #${id}. Keep scrolling to load more posts!</p>
      `;
      return post;
    }

    // Function to load posts
    function loadPosts() {
      if (postCount >= MAX_POSTS) {
        loading.classList.add('hidden');
        endMessage.classList.remove('hidden');
        return;
      }

      loading.classList.remove('hidden');
      setTimeout(() => { 
        for (let i = 0; i < 5; i++) {
          if (postCount >= MAX_POSTS) break;
          postCount++;
          const post = createPost(postCount);
          feed.appendChild(post);
        }
        loading.classList.add('hidden');
      }, 1000);
    }

    // Initial load
    loadPosts();

    // Infinite scroll
    window.addEventListener('scroll', () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      if (scrollTop + clientHeight >= scrollHeight - 5) { 
        loadPosts();
      }
    });

    // 11. Live Price Calculator
    const product = document.getElementById('product');
    const quantity = document.getElementById('quantity');
    const total = document.getElementById('total');
    function updateTotal() {
      total.textContent = product.value * quantity.value;
    }
    product.onchange = updateTotal;
    quantity.onchange = updateTotal;

    // 12. Temperature Converter
    const celsius = document.getElementById('celsius');
    const fahrenheit = document.getElementById('fahrenheit');
    celsius.oninput = () => {
      fahrenheit.value = (celsius.value * 9 / 5 + 32).toFixed(2);
    };
    fahrenheit.oninput = () => {
      celsius.value = ((fahrenheit.value - 32) * 5 / 9).toFixed(2);
    };

    // 13. Countdown Timer
    const timer = document.getElementById('timer');
    let timeLeft = 3600;
    setInterval(() => {
      const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
      const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
      const s = String(timeLeft % 60).padStart(2, '0');
      timer.textContent = `${h}:${m}:${s}`;
      if (timeLeft > 0) timeLeft--;
    }, 1000);

    // 14. Reading Progress
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${progress}%`;
    });

    // 15. BMI Calculator
    const weight = document.getElementById('weight');
    const height = document.getElementById('height');
    const bmiValue = document.getElementById('bmiValue');
    const bmiCategory = document.getElementById('bmiCategory');
    function calcBMI() {
      if (weight.value && height.value) {
        const bmi = weight.value / ((height.value / 100) ** 2);
        bmiValue.textContent = bmi.toFixed(2);
        bmiCategory.textContent = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
      }
    }
    weight.oninput = calcBMI;
    height.oninput = calcBMI;