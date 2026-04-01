// Чекаємо, поки завантажиться весь HTML
document.addEventListener('DOMContentLoaded', () => {
    
    // Знаходимо всі кнопки вкладок
    const tabButtons = document.querySelectorAll('.tab-btn');
    // Знаходимо всі блоки з контентом
    const tabContents = document.querySelectorAll('.tab-content');

    // Вішаємо подію кліку на кожну кнопку
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // 1. Забираємо клас 'active' у всіх кнопок і контенту
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // 2. Додаємо клас 'active' кнопці, на яку клікнули
            button.classList.add('active');

            // 3. Знаходимо потрібний контент по data-target і показуємо його
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});