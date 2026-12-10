package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import ru.medvedev.bookstore.services.BookService;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.mappers.BookMapper;
import ru.medvedev.bookstore.repositories.BookRepository;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Slf4j
@RestController
@RequestMapping("/api/books")
public class BookController {
    @Autowired
    private BookRepository repository;
    @Autowired
    private BookMapper bookMapper;
    @Autowired
    private BookService service;

    @GetMapping("/count")
    public long getCountBooks(){
        long count = repository.count();
        log.info("Количество книг: {}", count);
        return count;
    }

    @GetMapping("/available/count")
    public long getCountAvailableBooks(){
        long count = repository.countByAvailableId(1);
        log.info("Количество книг в наличии: {}", count);
        return count;
    }

    @GetMapping("/not-available/count")
    public long getCountNotAvailableBooks(){
        long count = repository.countByAvailableId(2);
        log.info("Количество книг не в наличии: {}", count);
        return count;
    }

    @GetMapping("/all")
    public List<BookDto> getAllBooks(){
        List<BookDto> books = service.getAll();
        log.info("Каталог отдан: {} книг", books.size());
        return books;
    }

    @GetMapping("/{id}/cover")
    public ResponseEntity<byte[]> getBookCoverById(@PathVariable Long id){
        log.info("Запрос обложки: bookId={}", id);
        byte[] coverBytes = service.getBookCoverById(id);

        if(coverBytes == null) {
            log.warn("Обложка не найдена: bookId={}", id);
            return ResponseEntity.notFound().build();
        }

        log.info("Обложка отдана: bookId={}, size={}", id, coverBytes.length);
        return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(coverBytes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookDto> getBookById(@PathVariable Long id){
        log.info("Запрос книги: id={}", id);
        Optional<Book> rawBook = repository.findById(id);

        if(rawBook.isEmpty()) {
            log.warn("Книга не найдена: id={}", id);
            return ResponseEntity.notFound().build();
        }

        BookDto bookDto = bookMapper.toDto(rawBook.get());
        log.info("Книга отдана: id={}, title={}", id, bookDto.getTitle());
        return ResponseEntity.ok().body(bookDto);
    }

    @PostMapping("/{id}/upload-image")
    public void insertCoverForBook(@PathVariable Long id, @RequestParam("file") MultipartFile file){
        log.info("Загрузка обложки: bookId={}, file={}, size={}", id, file.getOriginalFilename(), file.getSize());
        try{
            Optional<Book> bookOptional = repository.findById(id);

            if(bookOptional.isEmpty()) {
                log.warn("Обложка не сохранена, книга не найдена: bookId={}", id);
                return;
            }

            Book book = bookOptional.get();
            byte[] img = file.getBytes();
            book.setCover(img);
            repository.save(book);
            log.info("Обложка сохранена: bookId={}, size={}", id, img.length);
        } catch (IOException e) {
            log.error("Не удалось прочитать файл обложки: bookId={}", id, e);
            throw new RuntimeException(e);
        }
    }

    @PostMapping(value = "/create", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Boolean> create(@RequestPart("book") BookDto book, @RequestPart(value = "cover", required = false) MultipartFile cover){
        log.info("Запрос создания книги: title={}, cover={}", book.getTitle(), cover != null);
        Book result = null;
        byte[] img = null;
        try {
            if(cover != null)
                img = cover.getBytes();

            result = service.create(book, img);

            if(result == null) {
                log.warn("Книга не создана: title={}", book.getTitle());
                return ResponseEntity.noContent().build();
            }

            log.info("Книга создана: id={}, title={}", result.getId(), result.getTitle());
            return ResponseEntity.ok().body(true);
        } catch (Exception e) {
            log.error("Ошибка при создании книги: title={}", book.getTitle(), e);
            throw new RuntimeException(e);
        }
    }

    @PatchMapping(value = "/update", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Boolean> update(@RequestPart("book") BookDto book, @RequestPart(value = "cover", required = false) MultipartFile cover){
        log.info("Запрос обновления книги: id={}, title={}, cover={}", book.getId(), book.getTitle(), cover != null);
        Book result = null;
        byte[] img = null;
        try {
            if(cover != null)
                img = cover.getBytes();

            result = service.update(book, img);

            if(result == null) {
                log.warn("Книга не обновлена: id={}", book.getId());
                return ResponseEntity.status(404).build();
            }

            log.info("Книга обновлена: id={}, title={}", result.getId(), result.getTitle());
            return ResponseEntity.ok().body(true);
        } catch (Exception e) {
            log.error("Ошибка при обновлении книги: id={}", book.getId(), e);
            return ResponseEntity.noContent().build();
        }
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        log.info("Запрос удаления книги: id={}", id);
        service.delete(id);
        log.info("Запрос удаления книги обработан: id={}", id);
    }

    @GetMapping("/sorts/{sortId}/{genreId}")
    public List<BookDto> getByGenreId(@PathVariable Long genreId, @PathVariable Long sortId){
        log.info("Запрос каталога с фильтром: genreId={}, sortId={}", genreId, sortId);
        List<BookDto> books = service.getAllBySort(genreId, sortId);
        log.info("Каталог с фильтром отдан: genreId={}, sortId={}, {} книг", genreId, sortId, books.size());
        return books;
    }

    @GetMapping("/sorts/input/{data}")
    public List<BookDto> getByInputData(@PathVariable String data){
        log.info("Запрос поиска книг: query={}", data);
        List<BookDto> books = service.getAllBySort(data);
        log.info("Результат поиска отдан: query={}, {} книг", data, books.size());
        return books;
    }
}
