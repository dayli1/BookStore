BEGIN;

-- Clear mutable data; keep admins, genres, sorts, statuses, available_list, userrole
DELETE FROM orderbookstore;
DELETE FROM book;
DELETE FROM author;
DELETE FROM userbookstore WHERE userrole <> 2;

-- 150 authors: cover name/surname/biography combinations (never fully empty)
INSERT INTO author (name, surname, biography)
SELECT
    CASE (gs % 6)
        WHEN 0 THEN left('Алекс' || gs, 50)
        WHEN 1 THEN left('Мария' || gs, 50)
        WHEN 2 THEN NULL
        WHEN 3 THEN left('Иван' || gs, 50)
        WHEN 4 THEN left('ОченьДлинноеИмяАвтораНомер' || gs, 50)
        ELSE left('Елена' || gs, 50)
    END AS name,
    CASE (gs % 6)
        WHEN 0 THEN left('Смирнов' || gs, 100)
        WHEN 1 THEN NULL
        WHEN 2 THEN left('Козлова' || gs, 100)
        WHEN 3 THEN left('Петров' || gs, 100)
        WHEN 4 THEN left('ДлиннаяФамилияДляПроверкиОграниченияПоля' || gs, 100)
        ELSE left('Волкова' || gs, 100)
    END AS surname,
    CASE (gs % 5)
        WHEN 0 THEN NULL
        WHEN 1 THEN left('Краткая биография автора ' || gs || '.', 300)
        WHEN 2 THEN left(repeat('Биография ' || gs || '. ', 20), 300)
        WHEN 3 THEN left('Писатель жанровой прозы, номер ' || gs || '.', 300)
        ELSE left('Автор тестовых данных #' || gs, 300)
    END AS biography
FROM generate_series(1, 150) AS gs;

-- 9 regular users (+ existing admin = 10 total). Password for all regular: test123
INSERT INTO userbookstore (userrole, password, email) VALUES
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user01@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user02@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user03@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user04@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user05@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user06@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user07@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user08@test.com'),
(1, '$2a$10$gH0f/D3rP3B8v/ipo1mshezv3a3NlfKrNwOqdFFXo0rw9jqabDzky', 'user09@test.com');

-- 700 books: all genres, both availability, with/without author/genre/cover, edge prices/years/titles
WITH authors AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn FROM author
),
genres AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn FROM genre
),
genre_count AS (
    SELECT count(*)::int AS cnt FROM genre
),
author_count AS (
    SELECT count(*)::int AS cnt FROM author
)
INSERT INTO book (title, description, author, price, genre, isbn, year, cover, available)
SELECT
    left(
        CASE (gs % 7)
            WHEN 0 THEN 'Книга ' || gs
            WHEN 1 THEN 'Том №' || gs
            WHEN 2 THEN 'Роман-' || gs
            WHEN 3 THEN 'Сборник рассказов ' || gs
            WHEN 4 THEN 'ДлинноеНазваниеКнигиДляГраницыПоля' || gs
            WHEN 5 THEN 'А' || gs
            ELSE 'Тест книга ' || gs || ' XYZ'
        END,
        50
    ) AS title,
    CASE (gs % 5)
        WHEN 0 THEN 'Короткое описание книги ' || gs || '.'
        WHEN 1 THEN repeat('Подробное описание сюжета книги ' || gs || '. ', 8)
        WHEN 2 THEN 'Описание без лишних деталей #' || gs
        WHEN 3 THEN 'Жанровая проза. Тестовая запись ' || gs || '.'
        ELSE 'Описание для фильтрации и отображения карточки ' || gs || '.'
    END AS description,
    CASE
        WHEN gs % 19 = 0 THEN NULL
        ELSE (SELECT a.id FROM authors a, author_count ac WHERE a.rn = ((gs - 1) % ac.cnt) + 1)
    END AS author,
    CASE (gs % 9)
        WHEN 0 THEN 1
        WHEN 1 THEN 50
        WHEN 2 THEN 199
        WHEN 3 THEN 499
        WHEN 4 THEN 999
        WHEN 5 THEN 1500
        WHEN 6 THEN 2500
        WHEN 7 THEN 4999
        ELSE 9999
    END AS price,
    CASE
        WHEN gs % 23 = 0 THEN NULL
        ELSE (SELECT g.id FROM genres g, genre_count gc WHERE g.rn = ((gs - 1) % gc.cnt) + 1)
    END AS genre,
    left('978' || lpad(gs::text, 10, '0'), 20) AS isbn,
    CASE (gs % 8)
        WHEN 0 THEN 1890
        WHEN 1 THEN 1950
        WHEN 2 THEN 1980
        WHEN 3 THEN 1999
        WHEN 4 THEN 2005
        WHEN 5 THEN 2015
        WHEN 6 THEN 2020
        ELSE 2024
    END + ((gs % 5) - 2) AS year,
    CASE
        WHEN gs % 11 = 0 THEN decode('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082', 'hex')
        ELSE NULL
    END AS cover,
    CASE WHEN gs % 2 = 0 THEN 1 ELSE 2 END AS available
FROM generate_series(1, 700) AS gs;

-- Orders 0..100 per user (including admin), all statuses used
WITH users AS (
    SELECT id, email, row_number() OVER (ORDER BY id) AS rn
    FROM userbookstore
),
books AS (
    SELECT id, row_number() OVER (ORDER BY id) AS rn FROM book
),
book_count AS (
    SELECT count(*)::int AS cnt FROM book
),
plan AS (
    SELECT
        u.id AS user_id,
        u.email,
        CASE u.rn
            WHEN 1 THEN 0      -- edge: no orders
            WHEN 2 THEN 1      -- edge: single order
            WHEN 3 THEN 5
            WHEN 4 THEN 10
            WHEN 5 THEN 25
            WHEN 6 THEN 40
            WHEN 7 THEN 55
            WHEN 8 THEN 75
            WHEN 9 THEN 90
            ELSE 100           -- edge: max 100
        END AS order_count
    FROM users u
),
expanded AS (
    SELECT
        p.user_id,
        gs AS n
    FROM plan p
    CROSS JOIN LATERAL generate_series(1, p.order_count) AS gs
)
INSERT INTO orderbookstore (book, userbookstore, status)
SELECT
    (SELECT b.id FROM books b, book_count bc WHERE b.rn = ((e.n + e.user_id) % bc.cnt) + 1) AS book,
    e.user_id AS userbookstore,
    CASE (e.n % 3)
        WHEN 1 THEN 1  -- В обработке
        WHEN 2 THEN 2  -- Выдан
        ELSE 3         -- Отказ в выдаче
    END AS status
FROM expanded e;

-- Sync sequences
SELECT setval(pg_get_serial_sequence('author', 'id'), COALESCE((SELECT max(id) FROM author), 1), true);
SELECT setval(pg_get_serial_sequence('book', 'id'), COALESCE((SELECT max(id) FROM book), 1), true);
SELECT setval(pg_get_serial_sequence('userbookstore', 'id'), COALESCE((SELECT max(id) FROM userbookstore), 1), true);
SELECT setval(pg_get_serial_sequence('orderbookstore', 'id'), COALESCE((SELECT max(id) FROM orderbookstore), 1), true);

COMMIT;

-- Verification
SELECT 'authors' AS entity, count(*) AS cnt FROM author
UNION ALL SELECT 'books', count(*) FROM book
UNION ALL SELECT 'users', count(*) FROM userbookstore
UNION ALL SELECT 'admins', count(*) FROM userbookstore WHERE userrole = 2
UNION ALL SELECT 'orders', count(*) FROM orderbookstore
UNION ALL SELECT 'genres', count(*) FROM genre
UNION ALL SELECT 'sorts', count(*) FROM sorts
UNION ALL SELECT 'statuses', count(*) FROM status
UNION ALL SELECT 'available', count(*) FROM available_list
ORDER BY 1;

SELECT email, userrole, (
    SELECT count(*) FROM orderbookstore o WHERE o.userbookstore = u.id
) AS orders_cnt
FROM userbookstore u
ORDER BY u.id;

SELECT
    count(*) FILTER (WHERE author IS NULL) AS books_without_author,
    count(*) FILTER (WHERE genre IS NULL) AS books_without_genre,
    count(*) FILTER (WHERE cover IS NULL) AS books_without_cover,
    count(*) FILTER (WHERE cover IS NOT NULL) AS books_with_cover,
    count(*) FILTER (WHERE available = 1) AS available_yes,
    count(*) FILTER (WHERE available = 2) AS available_soon
FROM book;

SELECT status, count(*) FROM orderbookstore GROUP BY status ORDER BY status;
