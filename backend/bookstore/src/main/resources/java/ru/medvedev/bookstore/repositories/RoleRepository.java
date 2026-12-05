package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Role;

public interface RoleRepository extends JpaRepository<Role, Long> {
}
