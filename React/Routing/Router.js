/* cspell: disable */

/*    React Router 

React Router — это библиотека для маршрутизации в приложениях на React, 
которая позволяет создавать одностраничные приложения (SPA) 
с возможностью навигации между различными компонентами без перезагрузки страницы.

1) Устанавливаете react-router-dom.
2) Оборачиваете приложение в <BrowserRouter>.
3) Определяете маршруты с помощью <Route>.
4) Навигация — через <Link> или <NavLink>.
5) Используйте <Switch>, чтобы рендерить только первый совпавший маршрут.

Установка и настройка:

  npm install react-router-dom

  Настройка базовой структуры приложения

  Мы используем BrowserRouter для управления маршрутизацией и 
  Switch для отображения первого совпадающего маршрута.

Основные компоненты:

  - BrowserRouter: <BrowserRouter>
    Использует HTML5 History API для управления историей браузера. 
    Это позволяет создавать чистые URL без хэшей. 
    Рекомендуется использовать для большинства приложений.
  

  - HashRouter:  <HashRouter>
    Использует хэш-часть URL (часть после #) для управления маршрутизацией. 
    Это полезно для приложений, которые должны работать на серверах, не поддерживающих HTML5 History API.


  Их компоненты:  

    - Route: <Route>
      Определяет, какой компонент рендерить по определённому пути.
      Route должен быть внутри Router (например, BrowserRouter или HashRouter).

      path — путь маршрута.
      component — компонент для рендера.
      exact — если указан, маршрут сработает только при точном совпадении.
      loader - Функция, которая загружает данные перед рендерингом компонента. 
      action - Функция, которая обрабатывает действия, связанные с маршрутом, например, отправку формы. 
      children - Массив вложенных маршрутов, что позволяет создавать иерархию маршрутов.

        <Route path="/about" exact component={About} loader={userLoader} action={createUser } />
        <Route path="/contacts/:contactId" component={Contacts}/>
        <Route path="/users/*" element={<Users />} />
        <Route path="*" component={NotFound} />

      
        path="*" — это специальный путь, который соответствует любому URL. 
          Он используется для обработки маршрутов, которые не были определены в вашем приложении.

        Параметры маршрутов — это динамические значения, которые можно передавать через URL.
          Параметры определяются с помощью двоеточия (:) перед именем параметра в пути маршрута

        
    - RouterProvider: <RouterProvider>
      оборачивает ваше приложение и предоставляет экземпляр маршрутизатора всем компонентам внутри приложения.
      Вам нужно передать экземпляр маршрутизатора, созданный с помощью createBrowserRouter, в RouterProvider.
      Это позволяет централизованно управлять маршрутизацией, что упрощает обработку навигации, загрузки данных и рендеринга компонентов в зависимости от текущего маршрута.

       ReactDOM.createRoot(document.getElementById("root")).render(
          <RouterProvider router={router} />
        );


    - Link: 
      Используется для навигации без перезагрузки страницы.
      Link и NavLink тоже должны быть внутри Router, чтобы иметь доступ к контексту маршрутизации.
      
        to - указывает путь.

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

    - NavLink: 
      Расширяет Link.
      Позволяет добавлять стили к активной ссылке через activeClassName или style.
      Link и NavLink тоже должны быть внутри Router, чтобы иметь доступ к контексту маршрутизации.

        activeClassName / className(версии 6 и выше) — это пропс, который позволяет вам указать класс CSS, 
          который будет применяться к NavLink, когда он соответствует текущему маршруту.
          В этом примере, когда пользователь находится на главной странице (/), 
          ссылка "Home" будет иметь класс active, и её стиль изменится.

        style - позволяет вам передать объект стилей в NavLink, который будет применяться к элементу.
          В этом примере мы используем функцию в style, которая принимает объект с состоянием isActive. 
          Если ссылка активна, мы применяем стили.

        exact - маршрут должен точно соответствовать пути
          не поддерживается в компоненте NavLink из библиотеки react-router-dom версии 6 и выше


        <NavLink to="/" exact activeClassName="active">Home</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal'})}>
          About
        </NavLink>

    - Switch или Routes (React Router v6) 
      Он используется для определения маршрутов в приложении.
      Рендерит первый совпадающий маршрут из своих дочерних компонентов <Route>

    - Outlet
      Мспользуется для рендеринга вложенных маршрутов. 
      Он служит плейсхолдером, где будут отображаться компоненты, соответствующие вложенным маршрутам.
      Когда у вас есть маршруты, которые содержат другие маршруты (вложенные маршруты)

    - MemoryRouter - для тестирования
      Когда нужно обернуть ваш компонент в <Router> во время тестирования. 
      Он не требует реального URL. 
*/

// <Router> (BrowserRouter as Router) оборачивает всё приложение и управляет историей браузера.

// App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useParams,
  Outlet,
  Navigate,
  useNavigate,
} from "react-router-dom";

// Навигационное меню
function Navigation() {
  return (
    <nav>
      <NavLink
        to="/"
        end
        style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}
      >
        Главная
      </NavLink>{" "}
      |{" "}
      <NavLink
        to="/about"
        style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}
      >
        О нас
      </NavLink>{" "}
      |{" "}
      <NavLink
        to="/user/123"
        style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}
      >
        Профиль
      </NavLink>
    </nav>
  );
}

const Home = () => <h2>Home</h2>;
const About = () => <h2>About</h2>;
const UserSettings = () => <h2>UserSettings</h2>;
const NotFound = () => <h2>NotFound</h2>;

// Страница профиля пользователя с вложенными маршрутами
function UserProfile() {
  const { userId } = useParams();
  const navigate = useNavigate();

  if (!userId || userId === "0") {
    throw new Error("Неавторизованный доступ"); // Генерируем ошибку
  }

  const goToSettings = () => {
    navigate("settings"); // относительный переход к вложенному маршруту
  };

  return (
    <div>
      <h2>Профиль пользователя: {userId}</h2>
      <button onClick={goToSettings}>Перейти к настройкам</button>
      <Outlet /> {/* Здесь будут рендериться вложенные маршруты */}
    </div>
  );
}

// Основной компонент приложения с маршрутизацией
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollRestoration />
        <Navigation />
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/user/:userId"
            element={<UserProfile />}
            errorElement={<Login />}
          >
            <Route path="settings" element={<UserSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
