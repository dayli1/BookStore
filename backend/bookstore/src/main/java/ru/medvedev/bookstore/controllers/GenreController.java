package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.medvedev.bookstore.services.GenreService;
import ru.medvedev.bookstore.entities.Genre;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/genres")
public class GenreController {
    @Autowired
    private GenreService service;

    @GetMapping("/count")
    public long getCountGenres(){
        long count = service.count();
        log.info("Количество жанров: {}", count);
        return count;
    }

    @GetMapping("/all")
    public List<Genre> getAllGenres(){
        List<Genre> genres = service.getAll();
        log.info("Список жанров отдан: {} шт.", genres.size());
        return genres;
    }
}
