/* cspell: disable */

/*        Vitest 

- Как правило, быстрее благодаря своей современной архитектуре и оптимизирован для проектов Vite.
- Требуется ручная настройка модулей, что может обеспечить больший контроль, но может добавить сложности.
- Разработанный таким образом, чтобы быть совместимым с большинством Jest API, он облегчает переход тем, кто знаком с Jest.

1) Установка зависимостей

  npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom

  - vitest — тестовый раннер.
  - @testing-library/react — утилиты для тестирования React-компонентов.
  - @testing-library/jest-dom — дополнительные матчеры для Jest (и Vitest).
  - jsdom — эмуляция DOM в Node.js (нужна для тестов React).

2) Настройка Vitest

  обновите файл vite.config.ts (если используете Vite) или создайте vitest.config.ts для конфигурации Vitest.

3) Создайте файл настройки тестов

  Создайте файл src/setupTests.ts и добавьте туда:

  import '@testing-library/jest-dom';

4) Напишите простой тест

5) Добавьте скрипт запуска тестов в package.json

  "test": "vitest"



*/

// vite.config.ts

/// <reference types="vitest" />                    // нужно добавить эту строчку если ругается на test:{}
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // Включает глобальные функции тестирования (describe, it, expect и т.д.)
    environment: "jsdom", // Окружение для тестов (jsdom для браузероподобного, node для серверного)
    setupFiles: "./src/setupTests.ts", // Путь к файлу с настройками, который будет запускаться перед тестами
    include: ["src/**/*.test.{js,ts,tsx}"], // Паттерны файлов, которые будут запускаться как тесты
    exclude: ["node_modules", "dist"], // Паттерны файлов, которые будут исключены из тестирования
    coverage: {
      // Настройки покрытия кода (coverage) (Объект с настройками)
      provider: "istanbul", // Инструмент для сбора покрытия: 'istanbul' — классический и самый популярный инструмент для покрытия кода в JavaScript.'c8' — более современный инструмент, основанный на V8, иногда быстрее и точнее.
      reporter: ["text", "json", "html"], // Форматы отчётов: 'text' — выводит краткий отчёт в консоль. 'json' — создаёт JSON-файл с подробной информацией о покрытии (удобно для интеграции с другими инструментами). 'html' — генерирует интерактивный HTML-отчёт, который можно открыть в браузере и подробно изучить покрытие по файлам и строкам.
      reportsDirectory: "./coverage", // Папка для отчётов
      all: true, // Собираем покрытие по всем файлам
      include: ["src/**/*.{js,ts,tsx}"], // Включаем исходники
      exclude: ["src/**/*.test.{js,ts,tsx}", "node_modules", "dist"], // Исключаем тесты и сторонние файлы
      thresholds: {
        // это объект, который позволяет установить минимальные пороги покрытия кода для различных метрик
        global: {
          // пороги применяются ко всему проекту в целом
          statements: 80, // Минимальный процент операторов (statements), которые должны быть покрыты тестами. Операторы могут включать присваивания, вызовы функций, условные выражения и другие конструкции, которые выполняются во время выполнения программы.
          branches: 50, // Минимальный процент ветвлений (branches), которые должны быть покрыты тестами. Ветвления возникают в условных выражениях, таких как if, switch, for, и т.д.
          functions: 50, // Минимальный процент ветвлений (branches), которые должны быть покрыты тестами.
          lines: 50, // Минимальный процент строк кода, которые должны быть покрыты тестами.
        },
      },
    },
    watch: false, // Включение watch-режима (перезапуск тестов при изменениях). тестовый раннер будет следить за изменениями в файлах вашего проекта и автоматически перезапускать тесты, когда вы вносите изменения в код. Это позволяет разработчикам быстро получать обратную связь о том, как изменения влияют на тесты, без необходимости вручную перезапускать тесты каждый раз.
    reporters: ["default"], // Формат вывода резу льтатов тестов ['default', 'json']
    maxConcurrency: 5, // Максимальное количество параллельных тестов
    testTimeout: 10000, // Таймаут для каждого теста в миллисекундах
    mockReset: true, // Сбрасывать ли моки между тестами
  },
});

/*  Полезные CLI опции

--watch — запуск в режиме наблюдения (перезапуск тестов при изменениях). 
--coverage — запуск с генерацией отчёта покрытия
--run — запуск тестов один раз (без watch)
--reporter <name> — указать формат отчёта (например, dot, json, verbose)
--testNamePattern <pattern> — запуск тестов, имя которых соответствует паттерну
--update — обновить снапшоты

*/

// test

import React from "react";
import { render, screen } from "@testing-library/react";
import YourComponent from "./YourComponent";

describe("YourComponent", () => {
  it("renders a heading", () => {
    render(<YourComponent />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
  });
});


/*  

Основные функции React Testing Library (RTL)

  render(component) — рендерит React-компонент в виртуальный DOM для тестирования.
  screen — объект с методами для поиска элементов (например, getByText, getByRole). 
    - Используйте screen для поиска элементов.
    - Предпочитайте поиск по ролям (getByRole) или тексту (getByText), а не по классам или id.
    - Для асинхронных операций используйте waitFor или findBy* методы.
  fireEvent или userEvent — для симуляции событий (клики, ввод текста и т.д.).
  Мокайте внешние зависимости (API, таймеры) с помощью vi.fn() и vi.spyOn().

Основные функции Vitest
  describe — группирует тесты.
  it или test — описывает отдельный тест.
  expect — делает утверждения (ассерты).
  beforeEach, afterEach — хуки для подготовки и очистки перед/после тестов.


*/


/*    Основные методы screen

getBy*: Эти методы ищут элемент и выбрасывают ошибку, если элемент не найден. 
  Используются для поиска элементов, которые должны быть в документе.
  ищет среди всех потомков элемента

  getByText(text) — ищет элемент с указанным текстом.
  getByRole(role, options) — ищет элемент по роли (например, button, heading и т.д.).
  getByLabelText(label) — ищет элемент, связанный с меткой (например, <label>).
  getByPlaceholderText(placeholder) — ищет элемент с указанным текстом в атрибуте placeholder.
  getByDisplayValue(value) — ищет элемент с указанным значением.

queryBy*: Эти методы работают аналогично getBy*, но возвращают null, если элемент не найден, вместо выбрасывания ошибки. 
  Используются для поиска элементов, которые могут отсутствовать в документе.
  ищет среди всех потомков элемента

  queryByText(text)
  queryByRole(role, options)

findBy*: Эти методы возвращают Promise, который разрешается, когда элемент найден. 
  Используются для асинхронных операций, когда элемент может появиться позже (например, после загрузки данных).
  ищет среди всех потомков элемента

  findByText(text)
  findByRole(role, options)

Чтобы найти несколько элементов на странице, у нас есть:  getAllBy*, queryAllBy*, findAllBy*


getByRole(
  //  Если вы используете `screen`, то пропустите аргумент container: (но рекомендуется использовать screen )
  container: HTMLElement,
  role: string,
  options?: {
    hidden?: boolean = false,
    name?: TextMatch,
    description?: TextMatch,
    selected?: boolean,
    busy?: boolean,
    checked?: boolean,
    pressed?: boolean,
    suggest?: boolean,
    current?: boolean | string,
    expanded?: boolean,
    queryFallbacks?: boolean,
    level?: number,
    value?: {
      min?: number,
      max?: number,
      now?: number,
      text?: TextMatch,
    }
  }): HTMLElement


Роли: https://www.w3.org/TR/html-aria/#docconformance

a with href   	      role=link
a without href	      role=generic
div	                  role=generic
h1 to h6              role=heading
form	                role=form
img                   role=img or image
input type=text	      role=textbox
SVG                   role=graphics-document
table	                role=table
ul	                  role=list


*/

import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders button with correct text', () => {
  render(<MyComponent />);
  
  // Использование getByText
  const button = screen.getByText('Click me');
  expect(button).toBeInTheDocument();
  
  // Использование getByRole
  const buttonByRole = screen.getByRole('button', { name: /click me/i });
  expect(buttonByRole).toBeInTheDocument();
  
  // Использование findByText для асинхронного поиска
  const asyncElement = await screen.findByText('Loading...');
  expect(asyncElement).toBeInTheDocument();
});


//////////////////

import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import Header from '../../components/Header';

describe('Header component', () => {
  beforeEach(() => {
    render(<Header />);
  });

  it('renders without errors', () => {
    const anchorByRole = screen.getByRole('link');
    const imgByRole = screen.getByRole('img');
    const titleByRole = screen.getByRole('heading', {
      name: /Search Pokémon/i,
    });

    expect(anchorByRole).toBeInTheDocument();
    expect(imgByRole).toBeInTheDocument();
    expect(titleByRole).toBeInTheDocument();
    expect(titleByRole).toHaveTextContent('Search Pokémon');
  });

  it('click on anchor should transfer to website', () => {
    const anchorByRole = screen.getByRole('link');
    expect(anchorByRole).toHaveAttribute('href', 'https://pokeapi.co/about');
    expect(anchorByRole).toHaveAttribute('target', '_blank');
    expect(anchorByRole).toHaveAttribute('rel', 'noreferrer');
  });
});
