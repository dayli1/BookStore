package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import ru.medvedev.bookstore.entities.Book;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    Long countByAvailableId(int available);

    @Query("SELECT b FROM Book b ORDER BY b.price")
    List<Book> findAllByOrderByPrice();
    @Query("SELECT b FROM Book b ORDER BY b.title")
    List<Book> findAllByOrderByTitle();
    @Query("SELECT b FROM Book b ORDER BY b.year")
    List<Book> findAllByOrderByYear();

    List<Book> findAllByGenreId(Long id);

    @Query("SELECT b FROM Book b JOIN Genre g ON b.genreId = :genreId ORDER BY b.title")
    List<Book> findAllByGenreIdAndOrderByTitle(Long genreId);
    @Query("SELECT b FROM Book b JOIN Genre g ON b.genreId = :genreId ORDER BY b.price")
    List<Book> findAllByGenreIdAndOrderByPrice(Long genreId);
    @Query("SELECT b FROM Book b JOIN Genre g ON b.genreId = :genreId ORDER BY b.year")
    List<Book> findAllByGenreIdAndOrderByYear(Long genreId);


    @Query("""
    SELECT b FROM Book b
    JOIN Author a ON b.authorId = a.id
    WHERE b.title ILIKE CONCAT('%', :data, '%')
       OR a.name ILIKE CONCAT('%', :data, '%')
    ORDER BY
        CASE
            WHEN LOWER(b.title) = LOWER(:data) THEN 1
            WHEN LOWER(b.title) LIKE LOWER(CONCAT(:data, '%')) THEN 2
            WHEN LOWER(b.title) LIKE LOWER(CONCAT('%', :data, '%')) THEN 3
            ELSE 4
        END,
        b.title ASC
    """)
    List<Book> findAllByData(@Param("data") String data);
}
