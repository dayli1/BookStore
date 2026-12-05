package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Author;

import java.util.List;

public interface AuthorRepository extends JpaRepository<Author, Long> {
    List<Author> findByNameAndSurnameAndBiography(String name, String surname, String biography);
}
