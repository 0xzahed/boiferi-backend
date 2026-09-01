import { PrismaClient } from '../../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const categories = await prisma.category.createMany({
    data: [
      { id: 'cat-fiction', name: 'উপন্যাস', slug: 'fiction', description: 'Fiction books' },
      { id: 'cat-nonfiction', name: 'নন-ফিকশন', slug: 'nonfiction', description: 'Non-fiction books' },
      { id: 'cat-science', name: 'বিজ্ঞান', slug: 'science', description: 'Science books' },
      { id: 'cat-history', name: 'ইতিহাস', slug: 'history', description: 'History books' },
      { id: 'cat-poetry', name: 'কবিতা', slug: 'poetry', description: 'Poetry books' },
    ],
    skipDuplicates: true,
  });

  // Create authors
  const authors = await prisma.author.createMany({
    data: [
      { id: 'auth-1', name: 'হুমায়ূন আহমেদ', slug: 'humayun-ahmed' },
      { id: 'auth-2', name: 'জহির রায়হান', slug: 'zahir-raihan' },
      { id: 'auth-3', name: 'সুকুমার রায়', slug: 'sukumar-roy' },
      { id: 'auth-4', name: 'কাজী নজরুল ইসলাম', slug: 'kazi-nazrul-islam' },
      { id: 'auth-5', name: 'রবীন্দ্রনাথ ঠাকুর', slug: 'rabindranath-tagore' },
      { id: 'auth-6', name: 'সত্যজিৎ রায়', slug: 'satyajit-ray' },
    ],
    skipDuplicates: true,
  });

  // Create publishers
  const publishers = await prisma.publisher.createMany({
    data: [
      { id: 'pub-1', name: 'অন্যপ্রকাশ', slug: 'anyaprokash' },
      { id: 'pub-2', name: 'বাংলা একাডেমি', slug: 'bangla-academy' },
      { id: 'pub-3', name: 'মাওলা ব্রাদার্স', slug: 'maula-brothers' },
    ],
    skipDuplicates: true,
  });

  // Create books
  const books = await prisma.book.createMany({
    data: [
      { id: 'book-1', title: 'দেবী', isbn: '9789841234567', description: 'A mysterious story.', price: 350.00, stock: 25, pages: 220, language: 'bn', authorId: 'auth-1', publisherId: 'pub-1', categoryId: 'cat-fiction', isFeatured: true, bestseller: true, newArrival: false, coverColors: '["#8B4513","#D2691E"]', tags: '["mystery","thriller"]', formats: '["Paperback"]' },
      { id: 'book-2', title: 'নন্দিত নরকে', isbn: '9789841234568', description: 'A classic novel.', price: 280.00, stock: 15, pages: 180, language: 'bn', authorId: 'auth-1', publisherId: 'pub-1', categoryId: 'cat-fiction', isFeatured: true, bestseller: false, newArrival: true, coverColors: '["#4B0082","#9370DB"]', tags: '["classic","drama"]', formats: '["Paperback"]' },
      { id: 'book-3', title: 'আরণ্যক', isbn: '9789841234569', description: 'Nature and humanity.', price: 420.00, stock: 30, pages: 300, language: 'bn', authorId: 'auth-2', publisherId: 'pub-2', categoryId: 'cat-fiction', isFeatured: false, bestseller: true, newArrival: false, coverColors: '["#228B22","#90EE90"]', tags: '["nature","classic"]', formats: '["Hardcover","Paperback"]' },
      { id: 'book-4', title: 'অবলা', isbn: '9789841234570', description: 'Social drama.', price: 320.00, stock: 8, pages: 250, language: 'bn', authorId: 'auth-2', publisherId: 'pub-2', categoryId: 'cat-fiction', isFeatured: false, bestseller: true, newArrival: true, coverColors: '["#8B0000","#FF6347"]', tags: '["social","drama"]', formats: '["Paperback"]' },
      { id: 'book-5', title: 'আবোল তাবোল', isbn: '9789841234571', description: 'Nonsense rhymes.', price: 200.00, stock: 50, pages: 120, language: 'bn', authorId: 'auth-3', publisherId: 'pub-3', categoryId: 'cat-poetry', isFeatured: true, bestseller: false, newArrival: true, coverColors: '["#FF8C00","#FFD700"]', tags: '["poetry","humor"]', formats: '["Paperback"]' },
      { id: 'book-6', title: 'বিদ্রোহী', isbn: '9789841234572', description: 'Revolutionary poems.', price: 180.00, stock: 40, pages: 100, language: 'bn', authorId: 'auth-4', publisherId: 'pub-3', categoryId: 'cat-poetry', isFeatured: false, bestseller: false, newArrival: true, coverColors: '["#DC143C","#FF4500"]', tags: '["poetry","revolution"]', formats: '["Paperback"]' },
      { id: 'book-7', title: 'গীতাঞ্জলি', isbn: '9789841234573', description: 'Song offerings.', price: 250.00, stock: 35, pages: 150, language: 'bn', authorId: 'auth-5', publisherId: 'pub-2', categoryId: 'cat-poetry', isFeatured: true, bestseller: true, newArrival: false, coverColors: '["#4682B4","#87CEEB"]', tags: '["poetry","spiritual"]', formats: '["Hardcover","Paperback"]' },
      { id: 'book-8', title: 'ফেলুদা সমগ্র', isbn: '9789841234574', description: 'Detective series.', price: 500.00, stock: 20, pages: 450, language: 'bn', authorId: 'auth-6', publisherId: 'pub-1', categoryId: 'cat-fiction', isFeatured: true, bestseller: true, newArrival: true, coverColors: '["#191970","#4169E1"]', tags: '["detective","thriller"]', formats: '["Hardcover"]' },
    ],
    skipDuplicates: true,
  });

  console.log('Seeded books:', books.count);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
