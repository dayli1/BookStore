package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.medvedev.bookstore.repositories.AuthorRepository;

@Slf4j
@RestController
@RequestMapping("/api/authors")
public class AuthorController {
    @Autowired
    private AuthorRepository repository;

    @GetMapping("/count")
    public long getCountAuthors(){
        long count = repository.count();
        log.info("Количество авторов: {}", count);
        return count;
    }
}
