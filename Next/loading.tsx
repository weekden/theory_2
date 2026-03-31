/* cspell: disable */

/*
loading.tsx - это специальный файл в Next.js для автоматического отображения состояния загрузки! Это аналог Suspense, но встроенный в фреймворк.

Next.js автоматически показывает этот компонент пока:
  Страница загружается
  Данные fetching
  Route transition происходит



  app/
  layout.tsx
  loading.tsx          # ← Показывается при загрузке ЛЮБОЙ страницы
  dashboard/
    page.tsx
    loading.tsx        # ← Только при загрузке dashboard
    settings/
      page.tsx
      loading.tsx      # ← Только при загрузке settings


// Next.js автоматически оборачивает ваш page в Suspense
<Suspense fallback={<Loading />}>
  <Page />
</Suspense>
*/