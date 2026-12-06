package ru.medvedev.bookstore.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "userrole")
@Data
public class Role {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @Column(name = "name")
    private String name;
}
