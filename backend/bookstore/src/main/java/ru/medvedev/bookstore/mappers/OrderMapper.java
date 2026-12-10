package ru.medvedev.bookstore.mappers;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.dtos.UserDto;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.entities.Order;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.repositories.BookRepository;
import ru.medvedev.bookstore.repositories.StatusRepository;
import ru.medvedev.bookstore.repositories.UserRepository;

import java.util.Optional;

@Component
@AllArgsConstructor
public class OrderMapper implements Mapper<OrderDto, Order>{
    private final BookRepository bookRepository;
    private final BookMapper bookMapper;

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    private final StatusRepository statusRepository;

    @Override
    public OrderDto toDto(Order entity) {

        BookDto book = getBookById(entity.getBookId());
        UserDto user = getUserById(entity.getUserId());

        return OrderDto.builder()
                .id(entity.getId())
                .book(book)
                .user(user)
                .status(statusRepository.findById(entity.getStatusId()).get())
                .build();
    }

    private UserDto getUserById(Long userId) {
        if(userId == null){
            return null;
        }

        Optional<User> userOptional = userRepository.findById(userId);

        if(userOptional.isEmpty())
            return null;

        User user = userOptional.get();
        return userMapper.toDto(user);
    }

    private BookDto getBookById(Long bookId) {
        if(bookId == null){
            return null;
        }

        Optional<Book> bookOptional = bookRepository.findById(bookId);

        if(bookOptional.isEmpty())
            return null;

        Book book = bookOptional.get();
        return bookMapper.toDto(book);
    }
}
