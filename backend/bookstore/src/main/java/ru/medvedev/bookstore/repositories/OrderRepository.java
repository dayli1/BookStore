package ru.medvedev.bookstore.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.medvedev.bookstore.entities.Order;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findAllByUserId(Long userId);
    Long countByStatusId(Long status);
}
