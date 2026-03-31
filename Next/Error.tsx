/* cspell: disable */

/*      🎯 Уровни обработки ошибок в Next.js
1. error.tsx - Глобальная обработка ошибок
2. Глобальный error.tsx - Корневой обработчик
3. not-found.tsx - 404 ошибки
4. Обработка в Server Components
5. Обработка в Client Components
6. Обработка в API Routes

Иерархия error boundaries:

  app/
  layout.tsx
  error.tsx          # Глобальный обработчик
  dashboard/
    layout.tsx
    error.tsx        # Обработчик для dashboard
    settings/
      page.tsx
      error.tsx      # Обработчик для settings



*/

// 🚨 error.tsx - Глобальная обработка

// Создание error boundary:

// app/dashboard/error.tsx
'use client'; // Обязательно клиентский компонент

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="error-container">
      <h2>Something went wrong in Dashboard!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}



// 🔧 not-found.tsx - 404 ошибки

// app/not-found.tsx
export default function NotFound() {
  return (
    <div className="not-found">
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
    </div>
  );
}

// Программный вызов 404:

  if (!product) {
    notFound(); // Покажет not-found.tsx
  }

//
//
//
//
//
//
//
//


//                            ⚡ Обработка в Server Components

// Try/Catch подход:

// app/posts/page.tsx
export async function PostsPage() {
  try {
    const posts = await fetch('https://api.example.com/posts', {
      next: { revalidate: 60 }
    });
    
    if (!posts.ok) {
      throw new Error('Failed to fetch posts');
    }
    
    const data = await posts.json();
    
    return (
      <div>
        {data.map(post => (
          <div key={post.id}>{post.title}</div>
        ))}
      </div>
    );
    
  } catch (error) {
    // Можно вернуть fallback UI
    return (
      <div>
        <h2>Failed to load posts</h2>
        <p>Please try again later</p>
      </div>
    );
    
    // Или выбросить ошибку для error.tsx
    // throw new Error('Failed to fetch posts');
  }
}


//                    🎯 Обработка в Client Components

// Error Boundary с состоянием:

// components/SafeDataFetcher.tsx
'use client';
import { useState, useEffect } from 'react';

export function SafeDataFetcher() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/data');
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{JSON.stringify(data)}</div>;
}



// 
// 
// 
// 




//          🔌 Обработка в API Routes

// Централизованная обработка:

// app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const users = await db.user.findMany();
    
    if (!users) {
      return NextResponse.json(
        { error: 'Users not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(users);
    
  } catch (error) {
    console.error('API Error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}





//              🛠 Глобальная конфигурация ошибок

// Глобальный error.tsx:

// app/error.tsx
'use client';

export function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="global-error">
          <h2>Something went terribly wrong!</h2>
          <p>{error.message}</p>
          <button onClick={() => reset()}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}