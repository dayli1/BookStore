package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.dtos.UserDto;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.mappers.UserMapper;
import ru.medvedev.bookstore.repositories.UserRepository;

@Slf4j
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserRepository repository;
    @Autowired
    private UserMapper userMapper;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @GetMapping("/count")
    public long getCountUsers(){
        return repository.count();
    }




}
