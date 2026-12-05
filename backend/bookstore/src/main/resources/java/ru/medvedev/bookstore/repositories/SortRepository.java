package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Sorts;

public interface SortRepository extends JpaRepository<Sorts, Long> {
}
