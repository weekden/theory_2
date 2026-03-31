/* cspell: disable */

/*
createBrowserRouter
createRoutesFromElements
ScrollRestoration

*/

/*      createBrowserRouter

Это рекомендуемый маршрутизатор для всех веб-проектов React Router. 
функция, предназначенная для создания экземпляра маршрутизатора, 
который использует API истории браузера для навигации. 
Она позволяет определять маршруты в структурированном виде.

Вы можете определить массив объектов маршрутов, 
каждый из которых указывает пути, компоненты, загрузчики и вложенные маршруты.

Функция принимает необязательный второй аргумент для конфигурационных опций, таких как 
  
  basename, dataStrategy, patchRoutesOnNavigation.


https://reactrouter.com/6.30.1/routers/create-browser-router#createbrowserrouter
function createBrowserRouter(
  routes: RouteObject[],    
  opts?: {
    basename?: string;    
    future?: FutureConfig;   
    hydrationData?: HydrationState;
    dataStrategy?: DataStrategyFunction;
    patchRoutesOnNavigation?: PatchRoutesOnNavigationFunction;
    window?: Window;
  }
): RemixRouter;

RouteObject:
  path: Строка, определяющая путь маршрута.
  element: Компонент, который будет рендериться при совпадении маршрута.
  loader: Функция, которая загружает данные для маршрута.
  action: Функция, которая обрабатывает действия, связанные с маршрутом.
  children: Массив вложенных маршрутов.

*/

import React from "react";
import ReactDOM from "react-dom";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: homeLoader,
    children: [
      {
        path: "about",
        element: <About />,
        loader: aboutLoader,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
//
//
//
//
//
//
//
//
//

/*        createRoutesFromElements 

это вспомогательный инструмент, который создает объекты маршрута из элементов <Route>. 
Это полезно, если вы предпочитаете создавать свои маршруты в формате JSX, а не в виде объектов.

Он также используется внутри <Routes> для генерации объектов маршрута из его дочерних объектов <Route>.

function createRoutesFromElements(
  children: React.ReactNode
): RouteObject[];

interface RouteObject {
  caseSensitive?: boolean;
  children?: RouteObject[];
  element?: React.ReactNode;
  index?: boolean;
  path?: string;
}
*/

import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";

// делать так:
const router2 = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="about" element={<About />} />
    </Route>
  )
);

// вместо этого:
const router3 = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);

//
//
//
//
//
//
//
//
//

/*      ScrollRestoration




*/
