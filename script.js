const themeButton = document.getElementById('themeBtn');

themeButton.addEventListener('click', function() {

    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
        themeButton.textContent = '☀ Светлая тема';
    } else {
        themeButton.textContent = '🌙 Темная тема';
    }

});
// Находим все кнопки лайков
const likeButtons = document.querySelectorAll('.like-btn');

likeButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        // Находим счетчик внутри нажатой кнопки
        const countSpan = button.querySelector('.like-count');

        // Увеличиваем количество лайков
        let currentLikes = parseInt(countSpan.textContent);
        currentLikes++;

        // Записываем новое значение
        countSpan.textContent = currentLikes;

        // Меняем цвет кнопки
        button.style.backgroundColor = '#e74c3c';
        button.style.color = 'white';

    });

});
// Находим все кнопки Читать далее
const readMoreButtons = document.querySelectorAll('.read-more-btn');

readMoreButtons.forEach(function(btn) {

    btn.addEventListener('click', function() {

        // Находим текст перед кнопкой
        const textBlock = btn.previousElementSibling;

        // Переключаем сворачивание
        textBlock.classList.toggle('short');

        if (textBlock.classList.contains('short')) {
            btn.textContent = 'Читать далее';
        } else {
            btn.textContent = 'Свернуть';
        }

    });

});
// Имитация базы данных статей
const initialArticles = [
    {
        id: 1,
        title: "Законы Ньютона",
        date: "09 декабря 2026",
        isoDate: "2026-12-09",
        text: "Первый закон Ньютона описывает явление инерции. Второй закон устанавливает связь между силой, массой и ускорением тела: F = ma. Третий закон гласит, что силы взаимодействия двух тел равны по модулю и противоположны по направлению.",
        tags: "#физика #механика #законыНьютона"
    },
    {
        id: 2,
        title: "Законы сохранения энергии",
        date: "09 декабря 2026",
        isoDate: "2026-12-09",
        text: "Закон сохранения механической энергии гласит: в замкнутой системе при отсутствии сил сопротивления сумма кинетической и потенциальной энергий остаётся постоянной. Формула: E = Ek + Ep = const.",
        tags: "#физика #энергия #механика"
    },
    {
        id: 3,
        title: "Закон Ома для участка цепи",
        date: "09 декабря 2026",
        isoDate: "2026-12-09",
        text: "Сила тока на участке электрической цепи прямо пропорциональна напряжению и обратно пропорциональна сопротивлению. Формула закона Ома: I = U / R. Это один из основных законов электродинамики.",
        tags: "#физика #электродинамика #законОма"
    }
];
const postsContainer = document.getElementById('postsContainer');
function renderArticles(articlesArray) {
    // Очищаем контейнер
    postsContainer.innerHTML = '';

    // Проверяем, есть ли статьи
    if (articlesArray.length === 0) {
        postsContainer.innerHTML = '<p class="no-results">Ничего не найдено 😢</p>';
        return;
    }

    // Перебираем все статьи
    articlesArray.forEach(article => {

        const articleHtml = `
            <article>
                <header>
                    <h3>${article.title}</h3>
                    <p>Опубликовано: <time datetime="${article.isoDate}">${article.date}</time></p>
                </header>

                <p>${article.text}</p>

                <footer>
                    <p>Теги: ${article.tags}</p>
                </footer>
            </article>
        `;

        postsContainer.insertAdjacentHTML('beforeend', articleHtml);
    });
}

// Выводим статьи на страницу
renderArticles(initialArticles);
// Находим поле поиска
const searchInput = document.getElementById('searchInput');

// Слушаем ввод текста
searchInput.addEventListener('input', function(event) {

    // Переводим текст в нижний регистр
    const searchText = event.target.value.toLowerCase().trim();

    // Фильтруем статьи
    const filteredArticles = initialArticles.filter(article => {

        const inTitle = article.title.toLowerCase().includes(searchText);

        const inText = article.text.toLowerCase().includes(searchText);

        const inTags = article.tags.toLowerCase().includes(searchText);

        // Ищем совпадения в названии, тексте и тегах
        return inTitle || inText || inTags;
    });

    // Показываем найденные статьи
    renderArticles(filteredArticles);
});