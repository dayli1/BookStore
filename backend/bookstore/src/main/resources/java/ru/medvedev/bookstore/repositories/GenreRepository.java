package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Genre;

public interface GenreRepository extends JpaRepository<Genre, Long> {
}
