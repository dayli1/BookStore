package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.repositories.UserRepository;

@Slf4j
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserRepository repository;

    @GetMapping("/count")
    public long getCountUsers(){
        long count = repository.count();
        log.info("Количество пользователей: {}", count);
        return count;
    }
}
