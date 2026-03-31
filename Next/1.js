/* cspell: disable */

/*      Преимущества Next.js Image

<Image
  src="/hero.jpg"
  alt="Hero"
  width={800}
  height={600}
  // ✅ Автоматически конвертирует в WebP/AVIF
  // ✅ Сжимает без потерь качества
  // ✅ Создает несколько размеров
/>

Что делает Next.js Image:
  Форматы: WebP, AVIF, JPEG, PNG (автовыбор)
  Размеры: Генерирует 4-8 размеров каждого изображения
  CDN: Оптимизированная доставка через CDN
  Caching: Умное кэширование в браузере
  LQIP: Low Quality Image Placeholders

*/

/*

📊 Сравнение подходов
Pages Router	                    App Router	                              Описание
getServerSideProps	              fetch(..., {cache: 'no-store'})	          SSR
getStaticProps	                  fetch(..., {cache: 'force-cache'})	      SSG
getStaticProps + revalidate	      fetch(..., {next: {revalidate: 60}})	    ISR
getStaticPaths	                  generateStaticParams()	                  Статические пути
                                  generateMetadata()



 */

//                                           SSR vs SSG vs CSR?
// app/posts/page.tsx

// SSR (аналог getServerSideProps)
const posts = await fetch('https://api.example.com/posts', {
  cache: 'no-store'
});

// SSG (аналог getStaticProps)
const posts2 = await fetch('https://api.example.com/posts', {
  cache: 'force-cache'
});

// ISR (аналог getStaticProps + revalidate)
const posts3 = await fetch('https://api.example.com/posts', {
  next: { revalidate: 3600 } // Каждый час
});

//
//
//
//
//


//  generateStaticParams (аналог getStaticPaths)

// app/posts/[id]/page.tsx

// Статическая генерация путей
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(res => res.json());
  
  return posts.map(post => ({
    id: post.id.toString(),
  }));
}

// Сам компонент
export default async function PostPage({ params }) {
  try {
    const post = await fetch(`https://api.com/posts/${params.id}`);
    
    if (!post) {
      notFound(); // Показывает 404 page
    }
    
    return (
      <article>
        <h1>{post.title}</h1>
        <div>{post.content}</div>
      </article>
    );
  } catch (error) {
    throw new Error('Failed to fetch post'); // Показывает error.tsx
  }
  
}


//
//
//
//


// Можно комбинировать данные из разных источников
export default async function Dashboard() {
  const [user, posts, notifications] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchNotifications()
  ]);
  
  return (
    <div>
      <UserProfile user={user} />
      <PostsList posts={posts} />
      <Notifications list={notifications} />
    </div>
  );
}


//
//
//
//
//


// Динамические метаданные:

// app/posts/[id]/page.tsx

export async function generateMetadata({ params }) {
  const post = await fetch(`https://api.com/posts/${params.id}`);
  
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }) {
  const post = await fetch(`https://api.com/posts/${params.id}`);
  return <article>{/* ... */}</article>;
}