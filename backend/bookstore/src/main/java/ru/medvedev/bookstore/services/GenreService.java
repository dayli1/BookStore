package ru.medvedev.bookstore.services;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.entities.Genre;
import ru.medvedev.bookstore.repositories.GenreRepository;

import java.util.List;

@Slf4j
@Service
public class GenreService {

    @Autowired
    private GenreRepository repository;

    public long count(){
        long count = repository.count();
        log.info("Подсчёт жанров: {}", count);
        return count;
    }

    public List<Genre> getAll(){
        List<Genre> genres = repository.findAll();
        log.info("Жанры загружены из базы: {} шт.", genres.size());
        return genres;
    }
}
