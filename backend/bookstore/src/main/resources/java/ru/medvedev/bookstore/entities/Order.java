package ru.medvedev.bookstore.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "orderbookstore")
@Data
public class Order {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @Column(name = "book")
    private Long bookId;

    @Column(name = "userbookstore")
    private Long userId;

    @Column(name = "status")
    private Long statusId;
}
