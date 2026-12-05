package ru.medvedev.bookstore.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "book")
@Data
public class Book {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @Column(name = "title")
    private String title;

    @Column(name = "description")
    private String desc;

    @Column(name = "author")
    private Long authorId;

    @Column(name = "price")
    private Integer price;

    @Column(name = "genre")
    private Long genreId;

    @Column(name = "isbn")
    private String isbn;

    @Column(name = "year")
    private Integer year;

    @Column(name = "cover", columnDefinition = "bytea")
    private byte[] cover;

    @Column(name = "available")
    private Long availableId;
}
