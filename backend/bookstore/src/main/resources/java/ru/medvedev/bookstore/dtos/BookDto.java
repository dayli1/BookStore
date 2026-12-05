package ru.medvedev.bookstore.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ru.medvedev.bookstore.entities.Author;
import ru.medvedev.bookstore.entities.Available;
import ru.medvedev.bookstore.entities.Genre;

@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class BookDto {
    private Long id;
    private String title;
    private String desc;
    private Author author;
    private Integer price;
    private Genre genre;
    private String isbn;
    private Integer year;
    private byte[] cover;
    private Available available;
}
