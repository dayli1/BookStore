package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.medvedev.bookstore.Services.GenreService;
import ru.medvedev.bookstore.entities.Genre;
import ru.medvedev.bookstore.repositories.GenreRepository;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/genres")
public class GenreController {
    @Autowired
    private GenreRepository repository;
    @Autowired
    private GenreService service;

    @GetMapping("/count")
    public long getCountGenres(){
        return service.count();
    }

    @GetMapping("/all")
    public List<Genre> getAllGenres(){
        return service.getAll();
    }
}
