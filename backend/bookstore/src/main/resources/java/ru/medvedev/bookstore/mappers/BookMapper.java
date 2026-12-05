package ru.medvedev.bookstore.mappers;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.entities.Author;
import ru.medvedev.bookstore.entities.Available;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.entities.Genre;
import ru.medvedev.bookstore.repositories.AuthorRepository;
import ru.medvedev.bookstore.repositories.AvailableRepository;
import ru.medvedev.bookstore.repositories.GenreRepository;

import java.util.Optional;

@Slf4j
@Component
@AllArgsConstructor
public class BookMapper implements Mapper<BookDto, Book> {
    private final AuthorRepository authorRepository;
    private final GenreRepository genreRepository;
    private final AvailableRepository availableRepository;

    @Override
    public BookDto toDto(Book entity) {
        Author author = getAuthor(entity.getAuthorId());
        Genre genre = getGenre(entity.getGenreId());
        Available available = getAvailable(entity.getAvailableId());

        return BookDto.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .desc(entity.getDesc())
                .author(author)
                .price(entity.getPrice())
                .genre(genre)
                .isbn(entity.getIsbn())
                .year(entity.getYear())
                .cover(entity.getCover())
                .available(available)
                .build();
    }

    private Author getAuthor(Long id){
        if(id == null){
            Author unknown = new Author();
            unknown.setName("Неизвестен");
            return unknown;
        }

        Optional<Author> author = authorRepository.findById(id);

        if(author.isPresent()) return author.get();

        Author unknown = new Author();
        unknown.setName("Неизвестен");
        return unknown;
    }
    private Available getAvailable(Long id){
        if(id == null){
            Available unknown = new Available();
            unknown.setName("Неизвестно");
            return unknown;
        }

        Optional<Available> available = availableRepository.findById(id);

        if(available.isPresent()) return available.get();

        Available unknown = new Available();
        unknown.setName("Неизвестен");
        return unknown;
    }
    private Genre getGenre(Long id){
        if(id == null){
            Genre unknown = new Genre();
            unknown.setName("Неизвестен");
            return unknown;
        }

        Optional<Genre> genre = genreRepository.findById(id);

        if(genre.isPresent()) return genre.get();

        Genre unknown = new Genre();
        unknown.setName("Неизвестен");
        return unknown;
    }
}
