package ru.medvedev.bookstore.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "available_list")
@Data
public class Available {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @Column(name = "name")
    private String name;
}
