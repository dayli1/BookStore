package ru.medvedev.bookstore.controllers;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.services.AuthenticationService;
import ru.medvedev.bookstore.dtos.UserDto;
import ru.medvedev.bookstore.entities.User;
import org.springframework.security.core.Authentication;
import ru.medvedev.bookstore.mappers.UserMapper;

@Slf4j
@RestController
@RequestMapping("/api/auth")
public class AuthenticationController {
    @Autowired
    private UserMapper userMapper;
    @Autowired
    private AuthenticationService service;

    @PostMapping("/register")
    public ResponseEntity<UserDto> register(@RequestBody() User user){
        log.info("Запрос регистрации: email={}", user.getEmail());
        UserDto newUser = service.registration(user);

        if(newUser == null) {
            log.warn("Регистрация отклонена, email уже занят: {}", user.getEmail());
            return ResponseEntity.status(HttpServletResponse.SC_CONFLICT).build();
        }

        log.info("Регистрация выполнена: id={}, email={}", newUser.getId(), newUser.getEmail());
        return ResponseEntity.ok().body(newUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody() User user, HttpServletRequest request, HttpServletResponse response){
        log.info("Запрос входа: email={}", user.getEmail());
        UserDto founded = service.login(user, request, response);

        if(founded == null) {
            log.warn("Вход отклонён: email={}", user.getEmail());
            return ResponseEntity.status(401).build();
        }

        log.info("Вход выполнен: id={}, email={}", founded.getId(), founded.getEmail());
        return ResponseEntity.ok().body(founded);
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication){
        if(authentication == null || authentication instanceof AnonymousAuthenticationToken) {
            log.info("Текущий пользователь не аутентифицирован");
            return ResponseEntity.noContent().build();
        }

        log.info("Запрос текущего пользователя: email={}", authentication.getName());
        User founded = service.getCurrentUser(authentication.getName());

        if(founded == null) {
            log.warn("Аутентифицированный пользователь не найден в базе: email={}", authentication.getName());
            return ResponseEntity.ok().body(null);
        }

        log.info("Текущий пользователь найден: id={}, email={}", founded.getId(), founded.getEmail());
        return ResponseEntity.ok().body(userMapper.toDto(founded));
    }
}
