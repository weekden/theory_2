/*
client.request(...) -  Он принимает два аргумента: объект с параметрами запроса и колбек-функцию для обработки ответа.

Параметры запроса
  path: 
    /me  : Получает информацию о текущем авторизованном пользователе.
    /me/videos  : Получает список видео, загруженных текущим пользователем.
    /me/videos/{video_id}  : Получает информацию о конкретном видео, загруженном текущим пользователем. Замените {video_id} на идентификатор видео.
    /me/albums  : Получает список альбомов текущего пользователя.
    /me/albums/{album_id}/videos  : Получает список видео в указанном альбоме. Замените {album_id} на идентификатор альбома.
    /me/projects  : Получает список проектов текущего пользователя.
    /me/projects/{project_id}/videos  : Получает список видео в указанном проекте. Замените {project_id} на идентификатор проекта.
    
    /videos  : Получает список всех видео на платформе Vimeo. Может быть использован с фильтрами и параметрами запроса.
    /videos/{video_id}  : Получает информацию о конкретном видео на платформе. Замените {video_id} на идентификатор видео.
    
    /channels  : Получает список всех каналов на Vimeo.
    /channels/{channel_id}/videos  : Получает список видео в указанном канале. Замените {channel_id} на идентификатор канала.
    
    /users/{user_id}/videos  : Получает список видео, загруженных пользователем с указанным идентификатором. Замените {user_id} на идентификатор пользователя.
  
  query: {
    query: "nature",   Позволяет искать видео по ключевым словам.
    per_page: 10,   Указывает количество элементов, возвращаемых за один запрос.
    page: 1,    Указывает номер страницы результатов, что позволяет осуществлять
    sort: "date",   Указывает порядок сортировки результатов.
    direction: "desc",    Указывает направление сортировки (по возрастанию или убыванию).
    fields: "name,link",   Позволяет указать, какие поля вы хотите получить в ответе, тем самым уменьшая объем данных.
    filter: "available"   Указывает поле, по которому будет производиться фильтрация (например, по тегам).
  }


Колбек-функция (error, body, status_code, headers): Эта функция принимает четыре параметра:
  error: Если произошла ошибка во время запроса, она будет передана сюда.
  body: Это тело ответа от API, которое содержит данные о видео.
  status_code: Код состояния HTTP, который показывает, успешен ли запрос (например, 200 для успешного запроса).
  headers: Заголовки ответа, которые могут содержать дополнительную информацию.

Обработка ответа
  Внутри колбек-функции происходит проверка на наличие ошибки:
  Если error существует, выводится сообщение об ошибке в консоль.
  Если ошибки нет, выводится список видео, полученный из body.
*/

const { Vimeo } = require("vimeo");

const client = new Vimeo(
  "fcf026f46d0eb3d4f7a607ab13006936ab9811c0",
  "oqVsomRq+/a69vyorD46QFwT1JxZsjfhEOGFMCfQnmPK/LQ8AHAX8rcFuQRBRw1nbiiIfo0Y8YM2kXn3OOr+E9q7EVnTabYqMAGN0H+4fIl1xYRUmD9jYMOjnAnAJoWD",
  "fc5fce14a85d1809301a79b20d4497a8"
);

client.request(
  {
    path: "/videos",
    query: {
      query: "cute cats",
      per_page: 2,
      page: 1,
    },
  },
  (error, response, status_code, headers) => {
    if (error) {
      console.error("Error:", error);
    } else {
      console.log("List:", response);
    }
  }
);

/*
List: {
  total: 1735,
  page: 1,
  per_page: 10,
  paging: {
    next: '/videos?query=cute%20cats&per_page=10&page=2',
    previous: null,
    first: '/videos?query=cute%20cats&per_page=10&page=1',
    last: '/videos?query=cute%20cats&per_page=10&page=174'
  },
  data: [
    {
      uri: '/videos/450813916',
      name: 'Funny Cats| Baby Cats Cute and Funny Cat Video Compilation',
      description: 'Hope you also love animals like me subscribe to my channel. \n' +
        'My channel shares animal clips (cute, funny, thrilled)...\n' +
        'The very best and funniest cat videos ever! Get to wipe your laughing tears because this is so super hilarious! Cats never fail to amuse us and make us laugh! try not to laugh challenge ever!  look at all these cats how they fail, behave, meow, spin, beg... So ridiculous, funny, and cute! What is your favorite clip? :)\n' +
        ' \n' +
        'Hope you like our video, share it, and SUBSCRIBE! Watch also our other videos!\n' +
        '   \n' +
        ' MUSIC USED: Licensed under Creative Commons: By Attribution 3.0  https://creativecommons.org/licenses/.',
      type: 'video',
      link: 'https://vimeo.com/450813916',
      player_embed_url: 'https://player.vimeo.com/video/450813916?h=39f1e53207',
      duration: 358,
      width: 1280,
      language: 'en-US',
      height: 720,
      embed: [Object],
      created_time: '2020-08-23T15:28:04+00:00',
      modified_time: '2025-04-20T08:48:00+00:00',
      release_time: '2020-08-23T15:28:04+00:00',
      content_rating: [Array],
      content_rating_class: 'safe',
      rating_mod_locked: false,
      license: null,
      privacy: [Object],
      pictures: [Object],
      tags: [Array],
      stats: [Object],
      categories: [],
      uploader: [Object],
      metadata: [Object],
      user: [Object],
      app: [Object],
      play: [Object],
      status: 'available',
      resource_key: 'f37861f17a79c3141d9c624c8e172e4eec1ee806',
      upload: null,
      transcode: null,
      is_playable: true,
      has_audio: true
    },
    .........
  ]
*/
