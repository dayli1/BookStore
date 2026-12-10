package ru.medvedev.bookstore.services;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.dtos.UserDto;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.mappers.UserMapper;
import ru.medvedev.bookstore.repositories.UserRepository;

@Slf4j
@Service
public class AuthenticationService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private UserMapper userMapper;
    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private SecurityContextRepository securityContextRepository;

    public UserDto registration(User user){
        log.info("Проверка email перед регистрацией: {}", user.getEmail());
        User founded = userRepository.findByEmail(user.getEmail());

        if(founded != null) {
            log.warn("Регистрация остановлена, email уже есть в базе: {}", user.getEmail());
            return null;
        }

        user.setRoleId(1L);
        user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
        User newUser = userRepository.save(user);
        log.info("Пользователь сохранён: id={}, email={}, roleId={}", newUser.getId(), newUser.getEmail(), newUser.getRoleId());

        return userMapper.toDto(newUser);
    }

    public UserDto login(User user, HttpServletRequest request, HttpServletResponse response){
        log.info("Аутентификация: email={}", user.getEmail());
        try {
            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword()));

            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);
            securityContextRepository.saveContext(context, request, response);
            log.info("Сессия сохранена: email={}", user.getEmail());

            User founded = userRepository.findByEmail(user.getEmail());
            return userMapper.toDto(founded);
        } catch (AuthenticationException e) {
            log.warn("Аутентификация не прошла: email={}, причина={}", user.getEmail(), e.getMessage());
            return null;
        }
    }

    public User getCurrentUser(String email){
        log.info("Поиск текущего пользователя: email={}", email);
        User user = userRepository.findByEmail(email);
        if(user == null)
            log.warn("Пользователь по email сессии не найден: {}", email);
        else
            log.info("Пользователь сессии найден: id={}, email={}", user.getId(), user.getEmail());
        return user;
    }
}
