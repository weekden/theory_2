/* cspell: disable */

/*        Вложенные маршруты (Nested Routes) с <Outlet /> 

Позволяют создавать маршруты внутри других маршрутов.
Используются для организации сложных интерфейсов с несколькими уровнями навигации.
*/

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Link,
} from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="stats">Stats</Link> | <Link to="settings">Settings</Link>
      </nav>
      <Outlet /> {/* Здесь будут рендериться вложенные маршруты */}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="dashboard" element={<Dashboard />}>
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

function Stats() {
  return <h3>Stats Page</h3>;
}

function Settings() {
  return <h3>Settings Page</h3>;
}

//
//
//
//
//
//
//
//

/*        Redirects (Перенаправления) <Redirect> или <Navigate> (в React Router v6)

Позволяют автоматически перенаправлять пользователя с одного маршрута на другой.

Когда необходимо перенаправить пользователей на определенные страницы в зависимости от условий, 
таких как аутентификация или наличие данных.

Атрибут replace предотвращает добавление записи в историю браузера.

*/

import { Navigate } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/old-path" element={<Navigate to="/new-path" replace />} />
      <Route path="/new-path" element={<NewPage />} />
    </Routes>
  );
}

// Например, если пользователь не аутентифицирован, его можно перенаправить на страницу входа.
import { Navigate } from "react-router-dom";

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace={true} />;
  }
  return children; // Если аутентифицирован, рендерим дочерние компоненты
}

//
//
//
//
//
//
//
//

/*        Защита маршрутов (Route Guards)   ( обёртки или условный рендеринг )

Используются для ограничения доступа к определённым маршрутам (например, для аутентификации).
Обычно реализуются через обёртки (wrapper components) или условный рендеринг.


 */

function PrivateRoute({ isAuthenticated, children }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  const isAuthenticated = {
    /* логика проверки аутентификации */
  };

  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

//
//
//
//
//
//
//
//

/*      Pанжированное соответствие маршрутов  ( приоритетность маршрута )

Когда React Router пытается сопоставить URL-адрес с определенными маршрутами, 
он использует алгоритм, который оценивает маршруты по нескольким критериям. 

Это позволяет выбрать наиболее подходящий маршрут, 
даже если несколько маршрутов могут совпадать с одним и тем же URL.

Как работает ранжирование?

  1 - Количество сегментов:
    Чем больше сегментов в пути маршрута, тем выше его приоритет. 
    Например, маршрут с двумя сегментами будет иметь более высокий приоритет, чем маршрут с одним сегментом.

  2 - Статические и динамические сегменты:
    Статические сегменты (например, /teams/new) имеют более высокий приоритет, 
    чем динамические сегменты (например, /teams/:teamId), если они совпадают с URL.

  3 - Сплиты:
    Сплиты (или "wildcards") также имеют более низкий приоритет по сравнению с конкретными маршрутами.


URL-адрес выглядит так:   http://example.com/teams/new.

  <Route path="/teams/:teamId" /> - может соответствовать любому значению после /teams/, включая new.
  <Route path="/teams/new" /> - точно соответствует URL.

  Поскольку второй маршрут является статическим и точно соответствует URL, 
  React Router выберет его в качестве наиболее подходящего соответствия.
*/

//
//
//
//
//
//
//
//

/*          Активные ссылки     ( <NavLink> и хук useMatch )

Помогают пользователям ориентироваться в приложении, показывая, на какой странице они находятся.
Для этого используются компоненты <NavLink> и хук useMatch.

Большинство веб-приложений имеют постоянные разделы навигации 
в верхней части пользовательского интерфейса, боковую панель и часто несколько уровней. 

С помощью isActive можно легко изменить стиль активных элементов навигации, 
чтобы пользователь знал, где они находятся (isPending) 
или куда направляются (<NavLink>) в приложении.




*/

// <NavLink> в навигации
<NavLink
  style={({ isActive, isPending }) => {
    return {
      color: isActive ? "red" : "inherit",
    };
  }}
  className={({ isActive, isPending }) => {
    return isActive ? "active" : isPending ? "pending" : "";
  }}
/>;

// для стилизации элементов навигации вне контекста <NavLink>
import { useMatch } from "react-router-dom";

function MenuItem() {
  const match = useMatch("/about"); // Проверяем, совпадает ли текущий путь с "/about"
  return <li className={match ? "active" : ""}>О нас</li>;
}

//
//
//
//
//
//
//
//

/*          Относительные ссылки  ( path=":" )

позволяют создавать ссылки, которые зависят от текущего маршрута, а не от полного URL. 

Если пользователь находится по адресу https://example.com/home/project/123, это означает, 
что он видит компоненты <Home> и <Project>.

Внутри компонента <Project>:

  <a href="/home/project/123/abc"> 
    Это обычная HTML-ссылка, которая ведет на полный URL.

  <Link to="abc"> 
    Это относительная ссылка, которая добавляет abc к текущему пути.  
    https://example.com/home/project/123/abc
  
  <Link to=".">
    Эта ссылка ведет на текущий маршрут,
    https://example.com/home/project/123.
  
  <Link to=".."> 
    Эта ссылка поднимается на один уровень вверх по иерархии маршрутов
    https://example.com/home.
  
  <Link to=".." relative="path"> 
    Эта ссылка также поднимается на один уровень, но с использованием relative="path", 
    что позволяет перемещаться по сегментам пути. 
    https://example.com/home/project.



*/

<Route path="home" element={<Home />}>
  <Route path="project/:projectId" element={<Project />}>
    <Route path=":taskId" element={<Task />} />
  </Route>
</Route>;

//
//
//
//
//
//
//
//

/*        Загрузка данных  ( loader = {fn} )

Можно загружать данные, когда пользователь переходит по маршрутам. 
Это делается с помощью функции загрузчика (loader), которая может быть асинхронной.

Когда пользователь переходит по ссылке, например, https://example.com/real-salt-lake/45face3, 
все три загрузчика маршрутов (корневой, команды и игры) будут вызваны одновременно и загружены параллельно.
данные будут загружены до того, как пользовательский интерфейс будет отрисован

*/

<Route
  path="/"
  loader={async ({ request }) => {
    const res = await fetch("/api/user.json", {
      // загружает данные пользователя
      signal: request.signal,
    });
    const user = await res.json();
    return user;
  }}
  element={<Root />}
>
  <Route
    path=":teamId"
    loader={({ params }) => {
      return fetch(`/api/teams/${params.teamId}`); // загружает данные команды
    }}
    element={<Team />}
  >
    <Route
      path=":gameId"
      loader={({ params }) => {
        return fakeSdk.getTeam(params.gameId); // загружает данные игры, используя некоторый SDK
      }}
      element={<Game />}
    />
  </Route>
</Route>;

//
//
//
//
//
//
//
//
//

/*    Скелетный пользовательский интерфейс   ( <Suspense fallback={} и Await resolve={} )

подход, при котором вы показываете пользователю заполненный интерфейс (например, заглушки или скелеты), 
пока данные загружаются.

В загрузчике мы получаем данные для проблемы, комментариев и истории. 
Комментарии и история возвращаются как "обещания" (promises), 
а данные проблемы загружаются с помощью await.

Мы используем defer, чтобы указать, что комментарии и история могут загружаться позже, 
и это позволяет использовать <Suspense> для отображения временных заглушек.

Мы оборачиваем компоненты, которые зависят от отложенных данных, в <Suspense>
Это позволяет нам показывать временные заглушки (например, <LoadingSpinner /> ) во время загрузки данных.

  fallback — это проп (свойство) компонента <Suspense>, который указывает, 
    что именно нужно отобразить пока загружается асинхронный контент.
    Обычно в fallback передают компонент-заглушку — это может быть спиннер, скелетон, сообщение «Загрузка...»
    или любой другой индикатор ожидания.

  <Await> — это компонент, который используется в сочетании с <Suspense> 
    для управления асинхронными данными в React Router. 
    Он позволяет вам ожидать разрешения обещания (promise) и отображать контент, когда данные готовы.


*/

<Route
  path="issue/:issueId"
  element={<Issue />}
  loader={async ({ params }) => {
    const comments = fake.getIssueComments(params.issueId); // Получаем комментарии (обещание)
    const history = fake.getIssueHistory(params.issueId); // Получаем историю (обещание)
    const issue = await fake.getIssue(params.issueId); // Получаем проблему (ожидаем)

    // Используем defer для отложенной загрузки данных
    return defer({ issue, comments, history });
  }}
/>;

function Issue() {
  const { issue, history, comments } = useLoaderData(); // Получаем загруженные данные
  return (
    <div>
      <IssueDescription issue={issue} />

      {/* Suspense предоставляет временную заглушку */}
      <Suspense fallback={<LoadingSpinner />}>
        <Await resolve={history}>
          {/* Этот код выполнится, когда данные будут загружены */}
          {(resolvedHistory) => <IssueHistory history={resolvedHistory} />}
        </Await>
      </Suspense>

      <Suspense fallback={<LoadingSpinner />}>
        <Await resolve={comments}>
          <IssueComments />
        </Await>
      </Suspense>
    </div>
  );
}

function IssueComments() {
  const comments = useAsyncValue();
  return <div>{/* ... */}</div>;
}

//
//
//
//
//
//
//
//
//

/*    Мутации данных с помощью форм   ( <Form action="/project/new"> )

<Form action="/project/new">

Когда вы работаете с HTML-формами в React Router, вы можете отправлять данные формы, 
и это будет обрабатываться как навигационное событие. 
Это означает, что вместо обычного поведения браузера, когда страница перезагружается, 
React Router позволяет вам отправлять данные и обрабатывать их без перезагрузки страницы.

React Router блокирует обычное поведение браузера и создает запрос с данными формы.
Этот запрос отправляется на действие маршрута, которое соответствует action формы.
<Route path> соответствует <form action>

1) Когда форма отправляется, вызывается функция action, которая получает объект request.
2) Мы используем request.formData(), чтобы получить данные формы
3) После успешного создания проекта мы перенаправляем пользователя на страницу нового проекта с помощью redirect.

*/

<Form action="/project/new">
  <label>
    Project title
    <br />
    <input type="text" name="title" />
  </label>

  <label>
    Target Finish Date
    <br />
    <input type="date" name="due" />
  </label>
</Form>;

<Route
  path="project/new"
  action={async ({ request }) => {
    const formData = await request.formData();
    const newProject = await createProject({
      title: formData.get("title"),
      due: formData.get("due"),
    });

    const navigate = useNavigate();
    navigate(`/projects/${newProject.id}`); // Программное перенаправление на страницу нового проекта

    // или

    return redirect(`/projects/${newProject.id}`); // Перенаправление на страницу нового проекта
  }}
/>;

/*      Индикаторы занятости  (navigation.state)

Когда формы отправляются для выполнения действий по маршруту, у вас есть доступ к состоянию навигации, 
чтобы отображать индикаторы загрузки, отключать наборы полей и т. д.

*/

function NewProjectForm() {
  const navigation = useNavigation();
  const busy = navigation.state === "submitting";
  return (
    <Form action="/project/new">
      <fieldset disabled={busy}>
        <label>
          Project title
          <br />
          <input type="text" name="title" />
        </label>

        <label>
          Target Finish Date
          <br />
          <input type="date" name="due" />
        </label>
      </fieldset>
      <button type="submit" disabled={busy}>
        {busy ? "Creating..." : "Create"}
      </button>
    </Form>
  );
}

/*          Устройства для получения данных   ( useFetcher )

HTML-формы — это модель для мутаций, но у них есть одно серьёзное ограничение: 
одновременно может быть только одна форма, потому что отправка формы — это навигация.

<a href> и <form action>. Оба варианта вызывают навигацию в браузере.
Эквивалентами в React Router являются <Link> и <Form>.

Fetchers позволяют взаимодействовать с маршрутом действиями и загрузчиками, не вызывая навигацию в браузере, 
но при этом получая все стандартные преимуществаэ

Использование:
  - получение данных, не связанных с маршрутами пользовательского интерфейса 
    (всплывающие окна, динамические формы и т. д.)
  - отправляйте данные для действий без перехода по ссылкам 
    (общие компоненты, например подписка на рассылку)
  - обработка нескольких одновременных запросов в списке 
    (типичное «приложение для задач», в котором можно нажать несколько кнопок, и все они должны находиться в состоянии ожидания одновременно)
  - контейнеры с бесконечной прокруткой


  
*/

function Tasks() {
  const tasks = useLoaderData();
  return tasks.map((task) => (
    <div>
      <p>{task.name}</p>
      <ToggleCompleteButton task={task} />
    </div>
  ));
}

// <fieldset> используется для группировки элементов формы.
// Он отключается (disabled), если состояние fetcher не "idle",
// что предотвращает повторные отправки формы, пока предыдущая отправка еще не завершена.
function ToggleCompleteButton({ task }) {
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="post" action="/toggle-complete">
      <fieldset disabled={fetcher.state !== "idle"}>
        <input type="hidden" name="id" value={task.id} />
        <input
          type="hidden"
          name="status"
          value={task.complete ? "incomplete" : "complete"}
        />
        <button type="submit">
          {task.status === "complete" ? "Mark Incomplete" : "Mark Complete"}
        </button>
      </fieldset>
    </fetcher.Form>
  );
}

//

const fetcher = useFetcher();

return (
  <div>
    <button onClick={() => fetcher.load("/api/more-data")}>
      Загрузить больше данных
    </button>
    {fetcher.state === "loading" && <p>Загрузка...</p>}
    {fetcher.data && <pre>{JSON.stringify(fetcher.data)}</pre>}
  </div>
);

/*      Обработка условий гонки

когда несколько асинхронных операций выполняются одновременно,
и результат одной операции может повлиять на другую.

React Router автоматически обрабатывает состояния гонки, 
что позволяет избежать неправильного отображения данных:

  - Когда новый запрос отправляется, предыдущий запрос, который еще не завершился, автоматически отменяется.
  - Отмена только для связанных запросов
  - несколько компонентов, использующих useFetcher, и они будут работать независимо друг от друга.

*/

/*      Обработка ошибок ( errorElement )

React Router автоматически перехватывает большинство ошибок

Перехватывает ошибки, возникающие при:
  - Рендеринге компонентов (например, если компонент не может быть отрисован из-за ошибки).
  - Загрузке данных (например, если загрузчик данных вызывает ошибку).
  - Обновлении данных (например, если происходит ошибка при отправке формы).

- Когда возникает ошибка, отображается элемент ошибки, указанный в errorElement.
- Если в маршруте не указано errorElement, 
  ошибка будет передана ближайшему родительскому маршруту, который имеет errorElement.

*/

// Компонент для отображения ошибок маршрута
function RouteErrorBoundary() {
  const error = useRouteError(); // Получаем информацию об ошибке
  return (
    <div>
      <h1>Ошибка маршрута!</h1>
      <p>{error.message}</p> {/* Отображаем сообщение об ошибке */}
    </div>
  );
}

// Использование ErrorBoundary в маршрутах
// Используем RouteErrorBoundary для отображения ошибок
// если ошибка произойдет в маршруте login,
// она будет проброшена к родительскому маршруту, и будет отображен <ErrorBoundary />.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/some-route"
        element={
          <ErrorBoundary>
            <SomeComponent />
          </ErrorBoundary>
        }
        errorElement={<RouteErrorBoundary />}
      >
        <Route path="login" element={<Login />} />
      </Route>
      ;
    </Routes>
  );
}

/*        Восстановление прокрутки  ( ScrollRestoration )

ScrollRestoration используется для управления поведением прокрутки при навигации между страницами в приложении

Позволяет пользователям возвращаться к тому месту на странице, 
где они находились, после перехода на другую страницу и обратно.

- автоматически управляет восстановлением прокрутки
- можно настроить поведение восстановления прокрутки, чтобы оно зависело от других факторов, 
  таких как путь URL, а не только от местоположения
- можно запретить восстановление прокрутки для определенных ссылок или компонентов,

getKey - позволяет вам указать функцию, которая будет использоваться для определения ключа восстановления прокрутки.

preventScrollReset={true} - предотвратить сброс прокрутки до верхней части страницы при навигации
  <Link preventScrollReset={true} />
  <Form preventScrollReset={true} />

*/

import { ScrollRestoration } from "react-router-dom";

function App() {
  return (
    <div>
      <ScrollRestoration />
      {
        // или
        <ScrollRestoration
          getKey={(location) => location.pathname} // Используем путь URL как ключ --- "/about"
        />
      }
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
