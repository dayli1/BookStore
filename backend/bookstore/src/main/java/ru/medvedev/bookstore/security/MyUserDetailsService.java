package ru.medvedev.bookstore.security;

import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.repositories.UserRepository;

@Slf4j
@Service
public class MyUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public MyUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        log.info("Загрузка пользователя для Spring Security: email={}", username);
        User user = userRepository.findByEmail(username);

        if(user == null) {
            log.warn("Пользователь для входа не найден: email={}", username);
            throw new UsernameNotFoundException("Пользователь с таким именем не найден.");
        }

        log.info("Пользователь для входа загружен: id={}, email={}", user.getId(), user.getEmail());
        return new UserPrincipal(user);
    }
}
