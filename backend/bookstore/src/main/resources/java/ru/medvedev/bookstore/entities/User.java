package ru.medvedev.bookstore.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "userbookstore")
@Data
public class User {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @Column(name = "userrole")
    private Long roleId;

    @Column(name = "password")
    private String password;

    @Column(name = "email")
    private String email;
}
