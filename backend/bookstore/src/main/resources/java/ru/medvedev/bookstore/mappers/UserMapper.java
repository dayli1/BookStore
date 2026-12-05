package ru.medvedev.bookstore.mappers;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;
import ru.medvedev.bookstore.dtos.UserDto;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.repositories.RoleRepository;

@Component
@AllArgsConstructor
public class UserMapper implements Mapper<UserDto, User>{

    private final RoleRepository roleRepository;

    @Override
    public UserDto toDto(User entity) {
        return UserDto.builder()
                .id(entity.getId())
                .email(entity.getEmail())
                .password(entity.getPassword())
                .role(roleRepository.findById(entity.getRoleId()).get())
                .build();
    }
}
