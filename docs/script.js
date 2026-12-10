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
// Глобальный массив статей, полученных с сервера
let allArticles = [];

// Функция загрузки статей из SQLite
async function loadArticlesFromServer() {
    try {
        const response = await fetch('/api/posts');

        allArticles = await response.json();

        renderArticles(allArticles);

    } catch (error) {
        console.error('Не удалось загрузить статьи с сервера:', error);

        postsContainer.innerHTML =
            '<p>Ошибка соединения с сервером. Попробуйте позже.</p>';
    }
}

// Загружаем статьи при открытии сайта
loadArticlesFromServer();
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

    <button class="like-button" data-id="${article.id}">
        ❤️ ${article.likes || 0}
    </button>

    <button class="delete-button" data-id="${article.id}">
        🗑️ Удалить
    </button>
</footer>
            </article>
        `;

        postsContainer.insertAdjacentHTML('beforeend', articleHtml);
    });
}
// Обрабатываем нажатия на кнопки лайков
postsContainer.addEventListener('click', async function(event) {

    // Проверяем, нажали ли на кнопку лайка
    if (!event.target.classList.contains('like-button')) {
        return;
    }

    // Получаем ID статьи
    const postId = event.target.dataset.id;

    try {
        // Отправляем запрос серверу
        const response = await fetch(`/api/posts/${postId}/like`, {
            method: 'PATCH'
        });

        if (!response.ok) {
            throw new Error('Не удалось поставить лайк');
        }

        // Обновляем статьи с сервера
        await loadArticlesFromServer();

    } catch (error) {
        console.error('Ошибка лайка:', error);
        alert('Не удалось поставить лайк');
    }
});
// Обрабатываем нажатия на кнопки удаления
postsContainer.addEventListener('click', async function(event) {

    // Проверяем, нажали ли на кнопку удаления
    if (!event.target.classList.contains('delete-button')) {
        return;
    }

    // Получаем ID статьи
    const postId = event.target.dataset.id;

    // Подтверждаем удаление
    const confirmed = confirm('Ты действительно хочешь удалить эту статью?');

    if (!confirmed) {
        return;
    }

    try {
        // Отправляем запрос на сервер
        const response = await fetch(`/api/posts/${postId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Не удалось удалить статью');
        }

        // Обновляем список статей
        await loadArticlesFromServer();

        alert('Статья успешно удалена!');

    } catch (error) {
        console.error('Ошибка удаления:', error);
        alert('Не удалось удалить статью');
    }
});
// Находим поле поиска
const searchInput = document.getElementById('searchInput');

// Слушаем ввод текста
searchInput.addEventListener('input', function(event) {

    // Переводим текст в нижний регистр
    const searchText = event.target.value.toLowerCase().trim();

    // Фильтруем статьи
    const filteredArticles = allArticles.filter(article => {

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

// Обрабатываем отправку формы
addForm.addEventListener('submit', async function(event) {

    // Отменяем перезагрузку страницы
    event.preventDefault();

    // Получаем данные из полей
    const titleValue = postTitleInput.value.trim();
    const textValue = postTextInput.value.trim();
    const tagsValue = postTagsInput.value.trim() || '#физика';

    // Проверяем заголовок
    if (titleValue.length < 5) {
        alert('Заголовок должен содержать минимум 5 символов!');
        return;
    }

    // Проверяем текст
    if (textValue.length < 20) {
        alert('Описание слишком короткое. Минимум 20 символов!');
        return;
    }

    // Формируем дату
    const today = new Date();

    const formattedDate = today.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const isoDate = today.toISOString().split('T')[0];

    // Отправляем статью на сервер
    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: titleValue,
                date: formattedDate,
                isoDate: isoDate,
                text: textValue,
                tags: tagsValue
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Не удалось добавить статью');
        }

        // Добавляем полученную статью в начало списка
        allArticles.unshift(result);

        // Обновляем страницу
        renderArticles(allArticles);

        // Очищаем форму
        addForm.reset();

        alert('Статья успешно добавлена!');

    } catch (error) {
        console.error('Ошибка:', error);
        alert('Не удалось добавить статью. Проверь соединение с сервером.');
    }
});
