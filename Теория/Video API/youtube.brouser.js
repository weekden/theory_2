/*      
Основные компоненты запросов к API:

  URL: 
    Это адрес, по которому вы обращаетесь к API. В случае YouTube API это будет что-то вроде https://www.googleapis.com/youtube/v3/.

  Параметры запроса: 
    Это данные, которые вы передаете в запросе, чтобы уточнить, что именно вы хотите получить. Например:
      part: Указывает, какие части информации вы хотите получить (например, snippet, contentDetails, statistics). 
        В API YouTube v3 вы можете указать только один из доступных параметров part для каждого запроса. 
      q: Это строка запроса для поиска видео.
      type: Указывает тип результата (например, video, channel, playlist).
      maxResults: Указывает максимальное количество результатов, которые вы хотите получить.
      key: Ваш API-ключ для аутентификации.
  
  Метод запроса:
    Обычно это GET для получения данных. В нашем случае мы используем метод GET, чтобы запросить информацию о видео и поисковые результаты.

*/

const apiKey = "AIzaSyBH6Ks236gJO121LCKaEcU200VFrAvMt_k"; // Замените на ваш API-ключ

export async function searchYoutubeVideos(query, count, addVideo) {
  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=${count}&key=${apiKey}`
    );
    const data = await response.json();

    console.log(data.items);

    const videos = document.querySelectorAll(".video");
    Array.from(videos).forEach((item) => item.remove());

    if (data.items.length > 0) {
      data.items.forEach((item) => {
        const videoId = item.id.videoId;
        addVideo(`https://www.youtube.com/embed/${videoId}`);
      });
    }
  } catch (error) {
    console.error("Error fetching search results:", error);
  }
}
