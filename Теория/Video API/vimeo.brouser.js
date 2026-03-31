/*
Основные компоненты запросов к API:
  URL: 
    Это адрес, по которому вы обращаетесь к API. В случае Vimeo API это будет что-то вроде https://api.vimeo.com/.

  Параметры запроса: 
    Это данные, которые вы передаете в запросе, чтобы уточнить, что именно вы хотите получить. Например:
      query: Это строка запроса для поиска видео.
      per_page: Указывает максимальное количество результатов, которые вы хотите получить на страницу.
      page: Указывает номер страницы результатов, если вы хотите получить результаты по страницам.
      filter: Позволяет фильтровать результаты по различным критериям, например, по типу контента или дате публикации.
      sort: Указывает порядок сортировки результатов (например, по дате, популярности и т.д.).
  
  Метод запроса:
    Обычно это GET для получения данных. В нашем случае мы используем метод GET, чтобы запросить информацию о видео и поисковые результаты.

  Заголовки:
    Authorization: Bearer {токен_доступа}

    Для аутентификации запросов к API Vimeo необходимо передавать токен доступа в заголовках. 
    Для доступа к API Vimeo используются схемы аутентификации с токенами: 
      Bearer Token - Это основной метод аутентификации.
      Client Credentials Grant - Этот метод подходит для серверных приложений, когда нет необходимости в взаимодействии с пользователем. 
      Authorization Code Grant - Этот метод используется для приложений, требующих доступа к учетной записи пользователя.

Доступ к SDK плеера:
  
*/

const accessToken = "fc5fce14a85d1809301a79b20d4497a8";

export async function searchVimeoVideos(query, count, addVideo) {
  try {
    const response = await fetch(
      `https://api.vimeo.com/videos?query=${query}&per_page=${count}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const data = await response.json();
    console.log(data.data);

    const videos = document.querySelectorAll(".video");
    Array.from(videos).forEach((item) => item.remove());

    if (data.data.length > 0) {
      data.data.forEach((item) => {
        const videoId = item.uri.split("/").pop();
        addVideo(`https://player.vimeo.com/video/${videoId}`);
      });
    }
  } catch (error) {
    console.error("Error fetching search results:", error);
  }
}
