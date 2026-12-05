package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Available;

public interface AvailableRepository extends JpaRepository<Available, Long> {
}
