/* cspell: disable */

/*        React Router 

- это библиотека для навигации в React-приложениях.
- cоздает "одностраничное приложение" (SPA) с разными URL, без перезагрузки страницы.

BrowserRouter - обертка для приложения
Routes - контейнер для маршрутов
Route - определение маршрута
Link - навигация без перезагрузки

В React Router v6.4+ появился новый Data Router API с объявлением маршрутов через объекты.
  Старый (v5-v6.3): Декларативные <Route> компоненты внутри JSX
  Новый (v6.4+): Объявление маршрутов через объекты + Data API

В чем разница между Link и a (anchor) тегом?
  Link: Навигация без перезагрузки страницы (клиентский роутинг)
  a tag: Обычная ссылка с перезагрузкой страницы (серверный роутинг)

Ключевое использование:
  useNavigate - для программной навигации
  useParams - для динамических параметров
  useSearchParams - для query параметров
  ProtectedRoute - для защиты маршрутов
  Outlet - для вложенных маршрутов
*/

/*      Как создать router с новым API?

Loader: Функция для загрузки данных перед рендером компонента
Action: Функция для обработки форм и мутаций данных

*/

import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/users",
    element: <Users />,
    loader: async () => {
      const users = await fetch("/api/users").then((res) => res.json());
      return json(users); // Обязательно использовать json()
    },
    children: [
      {
        index: true, // path: ''
        element: <UserdHome />,
      },
      {
        path: "data",
        element: <UserData />,
      },
    ],
  },
  {
    path: "/users/new",
    element: <NewUserForm />,
    action: async ({ request }) => {
      const formData = await request.formData();
      return redirect(`/users/${newUser.id}`);
    },
    errorElement: <UserError />, // Компонент для ошибок
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

function Users() {
  const users = useLoaderData(); // Данные из loader

  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <>
      <Outlet /> {/* Рендер вложенных маршрутов */}
    </>
  );
}

function UserError() {
  const error = useRouteError();

  return (
    <div>
      {error.status} - {error.data}
    </div>
  );
}

//
//
//
/*    Как работать с динамическими параметрами в URL?

// Определение маршрута
<Route path="/users/:userId" element={<UserProfile />} />

// Компонент UserProfile
function UserProfile() {
  const { userId } = useParams(); // { userId: "123" }
  
  return <div>User ID: {userId}</div>;
}
*/

//
//
//
//
/*        Как использовать useNavigate для программной навигации?

const navigate = useNavigate();

navigate('/dashboard'); // Переход после успешного логина
navigate(-1) - назад
navigate('/users', { replace: true }) - заменить историю
*/
//
//
//
//
/*       Как работать с query параметрами?

const [searchParams, setSearchParams] = useSearchParams();

const page = searchParams.get('page') || '1';

setSearchParams({ search: newSearch, page: '1' });

*/

//
//
//
//
//
//
//
// Как реализовать Lazy Loading маршрутов?

import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Settings = lazy(() => import("./Settings"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

//
//
//
//
//

//  Как работать с вложенными маршрутами (Nested Routes) = Outlet?

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users" element={<UsersLayout />}>
          <Route index element={<UserList />} />
          <Route path=":userId" element={<UserProfile />}>
            <Route path="posts" element={<UserPosts />} />
            <Route path="settings" element={<UserSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// UsersLayout компонент
function UsersLayout() {
  return (
    <div>
      <nav>Users Navigation</nav>
      <Outlet /> {/* Здесь рендерятся вложенные маршруты */}
    </div>
  );
}

//
//
//
//
//
//

// Как обрабатывать 404 ошибки?

<Route path="*" element={<NotFound />} />;

//
//
//
//

// Как использовать useLocation для отслеживания изменений URL?

const location = useLocation();

location.pathname;

//
//
//
//
// Как реализовать модальные окна с роутингом?
