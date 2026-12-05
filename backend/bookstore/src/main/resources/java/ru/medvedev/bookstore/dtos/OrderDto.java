package ru.medvedev.bookstore.dtos;

import lombok.Builder;
import lombok.Data;
import ru.medvedev.bookstore.entities.Status;

@Builder
@Data
public class OrderDto {
    protected Long id;
    private BookDto book;
    private UserDto user;
    private Status status;
}
