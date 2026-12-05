package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Status;

public interface StatusRepository extends JpaRepository<Status, Long> {
}
