/* cspell: disable */

/*      SSR (Server-Side Rendering)

SSR (Server-Side Rendering): HTML генерируется на сервере и отправляется готовым
CSR (Client-Side Rendering): Пустой HTML + JavaScript рендерит на клиенте

Популярные решения:
  Next.js - полный фреймворк. Next.js сам настраивает сервер, роутинг, сборку

Преимущества SSR:
  SEO: Поисковые боты видят готовый контент
  Performance: Быстрая First Contentful Paint (FCP)
  Social Sharing: Правильные meta-теги для соцсетей
  Slow Networks: Работает даже при медленном JavaScript

Недостатки SSR?
  Сложность: Больше сложностей в настройке
  Server Load: Нагрузка на сервер
  TTI: Time to Interactive может быть больше
  Hydration Issues: Проблемы с гидратацией

SSR в Next.js
  Next.js автоматически делает SSR для страниц
  Функции для ПОДГОТОВКИ ДАННЫХ перед рендером страницы в Next.js
  getServerSideProps - Выполняется на сервере при КАЖДОМ запросе
    1. Персонализированные данные (ПРОФИЛЬ)
    2. Данные, которые часто меняются
    3. Зависит от пользовательского контекста
    4. Защищенные роуты (АДМИНКА)
  getStaticProps - Выполняется во время СБОРКИ, один раз
    1. Контент, который редко меняется (ТОВАРЫ, ГЛАВНАЯ, СТАТЬИ)




Проблемы с SSR и как их решать
  Проблема: Window/Document недоступны на сервере
  Решение: Dynamic imports или проверка typeof window
*/

//
//
//
//
// Как обрабатывать аутентификацию в SSR?
// Сервер проверяет куки и добавляет в props
export async function getServerSideProps(context) {
  const { req } = context;
  const token = req.cookies.token;

  if (!token) {
    return { redirect: { destination: "/login" } };
  }

  const user = await getUserFromToken(token);
  return { props: { user } };
}

/*     SSR в чистом React 

*/
import ReactDOMServer from "react-dom/server";

app.get("*", (req, res) => {
  const html = ReactDOMServer.renderToString(<App />);

  res.send(`
    <html>
      <body>
        <div id="root">${html}</div>
        <script src="/client-bundle.js"></script>
      </body>
    </html>
  `);
});
