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
let initialArticles = JSON.parse(localStorage.getItem('myBlogPosts')) || [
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
// 1. Находим форму и её элементы
const addForm = document.getElementById('addArticleForm');
const postTitleInput = document.getElementById('postTitle');
const postTextInput = document.getElementById('postText');
const postTagsInput = document.getElementById('postTags');

// 2. Слушаем событие отправки формы
addForm.addEventListener('submit', function(event) {

    // Отменяем перезагрузку страницы
    event.preventDefault();

    // 3. Собираем данные из полей ввода
    const titleValue = postTitleInput.value.trim();
    const textValue = postTextInput.value.trim();

    // Если теги не введены, ставим тег по умолчанию
    const tagsValue = postTagsInput.value.trim() || "#физика";
// Проверяем длину заголовка
if (titleValue.length < 5) {
    alert('Ошибка: Заголовок должен содержать минимум 5 символов!');
    return;
}

// Проверяем длину описания
if (textValue.length < 20) {
    alert('Ошибка: Описание слишком короткое. Минимум 20 символов!');
    return;
}
    // Формируем сегодняшнюю дату
    const today = new Date();

    const formattedDate = today.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const isoDate = today.toISOString().split('T')[0];

    // 4. Создаем новый объект статьи
    const newArticle = {
        id: initialArticles.length + 1,
        title: titleValue,
        date: formattedDate,
        isoDate: isoDate,
        text: textValue,
        tags: tagsValue
    };

    // 5. Добавляем задачу в начало массива
    initialArticles.unshift(newArticle);

    // Сохраняем статьи в памяти браузера
localStorage.setItem('myBlogPosts', JSON.stringify(initialArticles));

    // 6. Обновляем список статей
    renderArticles(initialArticles);

    // 7. Очищаем поля формы
    addForm.reset();
});