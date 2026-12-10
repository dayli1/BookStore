package ru.medvedev.bookstore.services;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.entities.Author;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.mappers.BookMapper;
import ru.medvedev.bookstore.repositories.AuthorRepository;
import ru.medvedev.bookstore.repositories.BookRepository;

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

    public List<BookDto> getAll(){
        List<BookDto> books = repository.findAll().stream().map(book -> bookMapper.toDto(book)).toList();
        log.info("Каталог загружен из базы: {} книг", books.size());
        return books;
    }

    public Book create(BookDto book, byte[] cover){
        log.info("Сохранение новой книги: title={}", book.getTitle());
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

            if(founded.isEmpty()) {
                inputAuthor = authorRepository.save(inputAuthor);
                log.info("Автор создан: id={}, {} {}", inputAuthor.getId(), inputAuthor.getSurname(), inputAuthor.getName());
            } else {
                inputAuthor = founded.getFirst();
                log.info("Найден существующий автор: id={}, {} {}", inputAuthor.getId(), inputAuthor.getSurname(), inputAuthor.getName());
            }

            if(cover != null) {
                rawBook.setCover(cover);
                log.info("К обложке приложен файл: {} байт", cover.length);
            }

            rawBook.setAuthorId(inputAuthor.getId());

            Book saved = repository.save(rawBook);
            log.info("Книга сохранена: id={}, title={}", saved.getId(), saved.getTitle());
            return saved;
        }
        catch (Exception e){
            log.error("Не удалось сохранить книгу: title={}", book.getTitle(), e);
        }

        return null;
    }

    public Book update(BookDto book, byte[] cover){
        log.info("Обновление книги: id={}, title={}", book.getId(), book.getTitle());
        try{
            Optional<Book> founded = repository.findById(book.getId());

            if(founded.isEmpty()) {
                log.warn("Книга для обновления не найдена: id={}", book.getId());
                return null;
            }

            Book rawBook = founded.get();

            if(rawBook.getTitle() != null && book.getTitle() != null)
                rawBook.setTitle(book.getTitle());
            if(rawBook.getDesc() != null && book.getDesc() != null)
                rawBook.setDesc(book.getDesc());
            if(rawBook.getPrice() != null && book.getPrice() != null)
                rawBook.setPrice(book.getPrice());
            if(rawBook.getYear() != null && book.getYear() != null)
                rawBook.setYear(book.getYear());
            if(rawBook.getGenreId() != null && book.getGenre() != null)
                rawBook.setGenreId(book.getGenre().getId());

            Author inputAuthor = new Author();

            if(book.getAuthor() != null) {
                inputAuthor.setName(book.getAuthor().getName());
                inputAuthor.setSurname(book.getAuthor().getSurname());
                inputAuthor.setBiography(book.getAuthor().getBiography());
                log.info("Автор в запросе: {} {}", inputAuthor.getSurname(), inputAuthor.getName());
            } else {
                inputAuthor.setId(rawBook.getAuthorId());
                log.info("Автор в запросе не передан, остаётся authorId={}", rawBook.getAuthorId());
            }

            List<Author> foundedAuthor = authorRepository.findByNameAndSurnameAndBiography(inputAuthor.getName(), inputAuthor.getSurname(),inputAuthor.getBiography());
            if(foundedAuthor.isEmpty()) {
                inputAuthor = authorRepository.save(inputAuthor);
                log.info("Для обновления создан автор: id={}", inputAuthor.getId());
            } else {
                inputAuthor = foundedAuthor.getFirst();
                log.info("Для обновления найден автор: id={}", inputAuthor.getId());
            }

            rawBook.setAuthorId(inputAuthor.getId());

            if(cover != null) {
                rawBook.setCover(cover);
                log.info("Обложка книги заменена: bookId={}, {} байт", book.getId(), cover.length);
            }

            Book saved = repository.save(rawBook);
            log.info("Книга обновлена в базе: id={}, title={}", saved.getId(), saved.getTitle());
            return saved;
        }
        catch (Exception e){
            log.error("Не удалось обновить книгу: id={}", book.getId(), e);
        }

        return null;
    }

    public void delete(Long id){
        log.info("Удаление книги из базы: id={}", id);
        repository.deleteById(id);
        log.info("Книга удалена из базы: id={}", id);
    }

    public List<BookDto> getAllBySort(Long genreId, Long sortId){
        log.info("Фильтрация каталога: genreId={}, sortId={}", genreId, sortId);
        List<Book> rawBooks = null;

        if(genreId == -1 && sortId == -1) {
            log.info("Жанр и сортировка не выбраны, берётся полный каталог");
            return getAll();
        }
        else if(genreId != -1 && sortId == -1) {
            log.info("Фильтр только по жанру: genreId={}", genreId);
            rawBooks = repository.findAllByGenreId(genreId);
        }
        else if (genreId == -1) {
            log.info("Фильтр только по сортировке: sortId={}", sortId);
            rawBooks = switch (sortId.intValue()) {
                case 1 -> repository.findAllByOrderByTitle();
                case 2 -> repository.findAllByOrderByYear();
                case 4 -> repository.findAllByOrderByPrice();
                default -> repository.findAll();
            };
        }
        else{
            log.info("Фильтр по жанру и сортировке: genreId={}, sortId={}", genreId, sortId);
            rawBooks = switch (sortId.intValue()) {
                case 1 -> repository.findAllByGenreIdAndOrderByTitle(genreId);
                case 2 -> repository.findAllByGenreIdAndOrderByYear(genreId);
                case 4 -> repository.findAllByGenreIdAndOrderByPrice(genreId);
                default -> repository.findAll();
            };
        }

        log.info("Фильтрация завершена: {} книг", rawBooks.size());
        return rawBooks.stream().map(book -> bookMapper.toDto(book)).toList();
    }

    public List<BookDto> getAllBySort(String data){
        log.info("Поиск книг по строке: query={}", data);
        List<Book> rawBooks = repository.findAllByData(data);
        log.info("Поиск завершён: query={}, найдено={}", data, rawBooks.size());
        return rawBooks.stream().map(book -> bookMapper.toDto(book)).toList();
    }

    public byte[] getBookCoverById(Long id) {
        log.info("Чтение обложки из базы: bookId={}", id);
        Optional<Book> book = repository.findById(id);

        if(book.isEmpty()) {
            log.warn("Книга для обложки не найдена: bookId={}", id);
            return null;
        }

        byte[] cover = book.get().getCover();
        if(cover == null)
            log.warn("У книги нет обложки: bookId={}", id);
        else
            log.info("Обложка прочитана: bookId={}, size={}", id, cover.length);
        return cover;
    }
}
