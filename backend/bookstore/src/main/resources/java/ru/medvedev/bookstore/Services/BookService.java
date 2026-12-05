package ru.medvedev.bookstore.Services;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.entities.Author;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.mappers.BookMapper;
import ru.medvedev.bookstore.repositories.AuthorRepository;
import ru.medvedev.bookstore.repositories.BookRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class BookService {
    @Autowired
    private BookRepository repository;
    @Autowired
    private OrderService orderService;
    @Autowired
    private AuthorRepository authorRepository;
    @Autowired
    private BookMapper bookMapper;

    public List<BookDto> getAll(){return repository.findAll().stream().map(book -> bookMapper.toDto(book)).toList();}

    public Book create(BookDto book, byte[] cover){
        try{
            Book rawBook = new Book();

            rawBook.setTitle(book.getTitle());
            rawBook.setDesc(book.getDesc());
            rawBook.setPrice(book.getPrice());
            rawBook.setIsbn(book.getIsbn());
            rawBook.setAvailableId(1L);
            rawBook.setYear(book.getYear());
            rawBook.setGenreId(book.getGenre().getId());

            Author inputAuthor = new Author();
            inputAuthor.setName(book.getAuthor().getName());
            inputAuthor.setSurname(book.getAuthor().getSurname());
            inputAuthor.setBiography(book.getAuthor().getBiography());

            List<Author> founded = authorRepository.findByNameAndSurnameAndBiography(inputAuthor.getName(), inputAuthor.getSurname(),inputAuthor.getBiography());

            if(founded.isEmpty()) inputAuthor = authorRepository.save(inputAuthor);
            else inputAuthor = founded.getFirst();

            if(cover != null) rawBook.setCover(cover);

            rawBook.setAuthorId(inputAuthor.getId());

            return repository.save(rawBook);
        }
        catch (Exception e){
            log.error(String.valueOf(this.getClass()), e);
        }

        return null;
    }

    public Book update(BookDto book, byte[] cover){
        try{
            Optional<Book> founded = repository.findById(book.getId());

            if(founded.isEmpty())
                return null;

            Book rawBook = founded.get();

            if(rawBook.getTitle() != null)
                rawBook.setTitle(book.getTitle());
            if(rawBook.getDesc() != null)
                rawBook.setDesc(book.getDesc());
            if(rawBook.getPrice() != null)
                rawBook.setPrice(book.getPrice());
            if(rawBook.getYear() != null)
                rawBook.setYear(book.getYear());
            if(rawBook.getGenreId() != null)
                rawBook.setGenreId(book.getGenre().getId());

            Author inputAuthor = new Author();

            if(book.getAuthor() != null) {
                inputAuthor.setName(book.getAuthor().getName());
                inputAuthor.setSurname(book.getAuthor().getSurname());
                inputAuthor.setBiography(book.getAuthor().getBiography());
            } else {
                inputAuthor.setId(rawBook.getAuthorId());
            }

            List<Author> foundedAuthor = authorRepository.findByNameAndSurnameAndBiography(inputAuthor.getName(), inputAuthor.getSurname(),inputAuthor.getBiography());
            if(foundedAuthor.isEmpty()) inputAuthor = authorRepository.save(inputAuthor);
            else inputAuthor = foundedAuthor.getFirst();

            rawBook.setAuthorId(inputAuthor.getId());

            if(cover != null) rawBook.setCover(cover);

            return repository.save(rawBook);
        }
        catch (Exception e){
            log.error(String.valueOf(this.getClass()), e);
        }

        return null;
    }

    public void delete(Long id){
        repository.deleteById(id);
    }

    public List<BookDto> getAllBySort(Long genreId, Long sortId){
        List<Book> rawBooks = null;

        if(genreId == -1 && sortId == -1)
            return getAll();
        else if(genreId != -1 && sortId == -1)
            rawBooks = repository.findAllByGenreId(genreId);
        else if (genreId == -1) {
            rawBooks = switch (sortId.intValue()) {
                case 1 -> repository.findAllByOrderByTitle();
                case 2 -> repository.findAllByOrderByYear();
                case 4 -> repository.findAllByOrderByPrice();
                default -> repository.findAll();
            };
        }
        else{
            rawBooks = switch (sortId.intValue()) {
                case 1 -> repository.findAllByGenreIdAndOrderByTitle(genreId);
                case 2 -> repository.findAllByGenreIdAndOrderByYear(genreId);
                case 4 -> repository.findAllByGenreIdAndOrderByPrice(genreId);
                default -> repository.findAll();
            };
        }

        return rawBooks.stream().map(book -> bookMapper.toDto(book)).toList();
    }

    public List<BookDto> getAllBySort(String data){
        List<Book> rawBooks = repository.findAllByData(data);
        return rawBooks.stream().map(book -> bookMapper.toDto(book)).toList();
    }

    public List<BookDto> getAllByUserId(Long userId) {
        List<OrderDto> orders = orderService.getAllOrdersByUserId(userId);

        if(orders.isEmpty())
            return List.of();

        List<BookDto> books = new ArrayList<>();

        for(OrderDto order : orders)
            books.add(order.getBook());

        return books;
    }
}
