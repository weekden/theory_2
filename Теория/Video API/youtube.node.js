/*
Метод google.youtube относится к YouTube Data API, который используется для взаимодействия с платформой YouTube.
Метод .youtube для инициализации клиента YouTube Data API с помощью библиотеки Google API Client.

Аргументы метода youtube: 
  version:
    Тип: Строка.
    Описание: Указывает версию API, с которой вы хотите работать. ("v3", является последней на момент написания)
  auth:
    Тип: Строка или объект.
    Описание: Указывает метод аутентификации для доступа к API. 
      Обычно это ваш API-ключ (apiKey), OAuth 2.0 токен или другой метод аутентификации, 
      который позволяет вашему приложению взаимодействовать с API.


Основные методы YouTube Data API
  search.list: Позволяет искать видео, каналы и плейлисты на YouTube по заданным ключевым словам.  
  videos.list: Получает информацию о видео, включая метаданные, статистику и другие данные.  
  playlists.list: Позволяет получать информацию о плейлистах, их содержимом и метаданных.  
  playlistItems.list: Получает элементы (видео) из указанного плейлиста.  
  channels.list: Позволяет получать информацию о каналах, включая количество подписчиков, описание и другие данные.  
  comments.list: Позволяет извлекать комментарии к видео.  
  comments.insert: Позволяет добавлять новые комментарии к видео.  
  videos.insert: Позволяет загружать новые видео на YouTube.
  и другие

Вот некоторые основные их ключевые свойства (для каждого метода разные):
  part: Указывает, какие части информации о результатах поиска нужно вернуть (например, snippet, contentDetails, statistics).
  q: Строка запроса для поиска (ключевые слова).
  maxResults: Максимальное количество результатов, которые нужно вернуть.
  type: Типы объектов, которые нужно искать (например, video, channel, playlist).
  order: Порядок сортировки результатов (например, date, rating, relevance).
  id / channelId / playlistId / videoId : Идентификаторы данных, которые нужно получить (можно указать несколько через запятую).
  и другие

*/

/* 

Пример кода:
Запустите 

node youtube.node.js

*/

const apiKey = "AIzaSyBH6Ks236gJO121LCKaEcU200VFrAvMt_k";

const { google } = require("googleapis");

const youtube = google.youtube({ version: "v3", auth: apiKey });

async function searchVideos(query) {
  try {
    const response = await youtube.search.list({
      part: "snippet",
      q: query,
      type: "video",
      maxResults: 2,
    });
    console.log(response.data.items);
  } catch (error) {
    console.error("Error fetching video details:", error);
  }
}

async function getVideoDetails(videoId) {
  try {
    const response = await youtube.videos.list({
      part: "snippet,contentDetails,statistics",
      id: videoId,
    });
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching video details:", error);
  }
}

searchVideos("Cute cats");
getVideoDetails("cytJLvf-eVs");

/*
{
  kind: 'youtube#videoListResponse',      
  etag: 'NdXyrwKuA9U2Ruw6cvNc6uH4LEQ',    
  items: [
    {
      kind: 'youtube#video',
      etag: 'Fd_GtmH6k__6QdSGXwBb3JuARbM',
      id: 'cytJLvf-eVs',
      snippet: [Object],
      contentDetails: [Object],
      statistics: [Object]
    }
  ],
  pageInfo: { totalResults: 1, resultsPerPage: 1 }
}
*/

/*
[
  {
    kind: 'youtube#searchResult',
    etag: 'htWU3Zrm-78qW832UHCiUUvvi6Y',
    id: { kind: 'youtube#video', videoId: 'ASFCURj-2hQ' },
    snippet: {
      publishedAt: '2024-09-26T03:51:17Z',
      channelId: 'UCntAD-sZOPUXRIcw9syL-MQ',
      title: 'Cat 🐈 &amp; cute baby 🐥 laughing video #funnyvideo #cutebaby #comedy #laugh #shorts',
      description: 'Cat & cute baby laughing video #funnyvideo #cutebaby #comedy #laugh #shorts.',
      thumbnails: [Object],
      channelTitle: 'Toon4',
      liveBroadcastContent: 'none',
      publishTime: '2024-09-26T03:51:17Z'
    }
  },
  {
    kind: 'youtube#searchResult',
    etag: 'MCvmIQjIFdKUQoQSNcDQyethrSc',
    id: { kind: 'youtube#video', videoId: '17bLc4y6lcw' },
    snippet: {
      publishedAt: '2025-01-18T10:31:31Z',
      channelId: 'UCTmml_z2rBmxDUA9Ie4o_uA',
      title: 'Cat videos cute cats kittens 😻🐾',
      description: 'cat #cats #cute #funnycat #funnycats #cutecat #funnymoments #cutecat #kitten #kittens #catvideo #catsvideo #catfunnyvideo ...',
      thumbnails: [Object],
      channelTitle: 'Little Kitten 21',
      liveBroadcastContent: 'none',
      publishTime: '2025-01-18T10:31:31Z'
    }
  }
]
 */
