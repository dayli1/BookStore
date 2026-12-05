package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import ru.medvedev.bookstore.Services.BookService;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.mappers.BookMapper;
import ru.medvedev.bookstore.repositories.BookRepository;

import java.io.IOException;
import java.util.ArrayList;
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
        return repository.count();
    }
    @GetMapping("/available/count")
    public long getCountAvailableBooks(){return repository.countByAvailableId(1);}
    @GetMapping("/not-available/count")
    public long getCountNotAvailableBooks(){return repository.countByAvailableId(2);}

    @GetMapping("/all")
    public List<BookDto> getAllBooks(){
        return service.getAll();
    }

    @GetMapping("/all/{userId}")
    public List<BookDto> getAllBooksByUserId(@PathVariable Long userId){
        return service.getAllByUserId(userId);
    }

    @GetMapping("/{id}/cover")
    public ResponseEntity<byte[]> getBookCoverById(@PathVariable Long id){
        Optional<Book> book = repository.findById(id);

        if(book.isEmpty())
            return ResponseEntity.notFound().build();

        return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(book.get().getCover());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookDto> getBookById(@PathVariable Long id){
        Optional<Book> rawBook = repository.findById(id);

        if(rawBook.isEmpty())
            return ResponseEntity.notFound().build();

        BookDto bookDto = bookMapper.toDto(rawBook.get());
        return ResponseEntity.ok().body(bookDto);
    }

    @PostMapping("/{id}/upload-image")
    public void insertCoverForBook(@PathVariable Long id, @RequestParam("file") MultipartFile file){
        try{
            Book book = repository.findById(id).get();
            byte[] img = file.getBytes();
            book.setCover(img);
            repository.save(book);
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @PostMapping(value = "/create", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Book> create(@RequestPart("book") BookDto book, @RequestPart(value = "cover", required = false) MultipartFile cover){
        Book result = null;
        byte[] img = null;
        try {
            if(cover != null)
                img = cover.getBytes();

            result = service.create(book, img);

            if(result == null)
                return ResponseEntity.noContent().build();

            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @PatchMapping(value = "/update", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Book> update(@RequestPart("book") BookDto book, @RequestPart(value = "cover", required = false) MultipartFile cover){
        Book result = null;
        byte[] img = null;
        try {
            if(cover != null)
                img = cover.getBytes();

            result = service.update(book, img);

            if(result == null)
                return ResponseEntity.status(404).build();

            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        service.delete(id);
    }

    @GetMapping("/sorts/{sortId}/{genreId}")
    public List<BookDto> getByGenreId(@PathVariable Long genreId, @PathVariable Long sortId){
        return service.getAllBySort(genreId, sortId);
    }

    @GetMapping("/sorts/input/{data}")
    public List<BookDto> getByInputData(@PathVariable String data){
        return service.getAllBySort(data);
    }
}