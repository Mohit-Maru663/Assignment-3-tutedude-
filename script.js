const greetBtn = document.getElementById('greetBtn');
    const nameInput = document.getElementById('nameInput');
    const header = document.getElementById('header');

    greetBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      header.textContent = name ? `Hello, ${name}` : 'Hello';
    });

   
    const boxes = document.querySelectorAll('.box');
    boxes.forEach(box => {
      box.addEventListener('click', (e) => {
        const color = box.dataset.color;        
        box.style.backgroundColor = color;
      });
    });
