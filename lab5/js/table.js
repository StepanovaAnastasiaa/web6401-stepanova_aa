const tableBody = document.getElementById('table-body');
const statusText = document.getElementById('table-status');

// === 3. АСИНХРОННЫЙ ЗАПРОС С ОБРАБОТКОЙ ОШИБОК ===
async function loadTableData() {
    try {
        statusText.textContent = 'Загрузка данных...';
        
        const response = await fetch('http://localhost:8000/masterpieces');
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Очищаем таблицу
        tableBody.innerHTML = '';
        
        // Заполняем новыми данными
        data.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="table__td table__cell--left">${item.title}</td>
                <td class="table__td table__cell--center">${item.author}</td>
                <td class="table__td table__cell--right">${item.year}</td>
            `;
            tableBody.appendChild(row);
        });
        
        statusText.textContent = `Данные обновлены: ${new Date().toLocaleTimeString('ru-RU')}`;
        statusText.style.color = 'green';
        
    } catch (error) {
        console.error('Ошибка загрузки:', error);
        statusText.textContent = 'Ошибка загрузки данных! Проверьте сервер.';
        statusText.style.color = 'red';
        tableBody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: red;">Не удалось загрузить данные</td></tr>';
    }
}

// === 4. ПЕРИОДИЧЕСКОЕ ОБНОВЛЕНИЕ (раз в 5 минут) ===
document.addEventListener('DOMContentLoaded', () => {
    // 1. Загружаем сразу при открытии страницы
    loadTableData();
    
    // 2. Ставим интервал на 5 минут (5 * 60 * 1000 миллисекунд)
    setInterval(loadTableData, 300000);
});