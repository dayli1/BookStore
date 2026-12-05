package ru.medvedev.bookstore.dtos;

import lombok.Builder;
import lombok.Data;
import ru.medvedev.bookstore.entities.Role;

@Builder
@Data
public class UserDto {
    protected Long id;
    private Role role;
    private String password;
    private String email;
}
