package ru.medvedev.bookstore.controllers;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.Services.AuthenticationService;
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
        UserDto newUser = service.registration(user);

        if(newUser == null)
            return ResponseEntity.status(HttpServletResponse.SC_CONFLICT).build();

        return ResponseEntity.ok().body(newUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody() User user, HttpServletRequest request, HttpServletResponse response){
        UserDto founded = service.login(user, request, response);

        if(founded == null)
            return ResponseEntity.status(401).build();

        return ResponseEntity.ok().body(founded);
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication){
        if(authentication == null || authentication instanceof AnonymousAuthenticationToken)
            return ResponseEntity.noContent().build();

        User founded = service.getCurrentUser(authentication.getName());

        if(founded == null)
            return ResponseEntity.ok().body(null);

        return ResponseEntity.ok().body(userMapper.toDto(founded));
    }
}
