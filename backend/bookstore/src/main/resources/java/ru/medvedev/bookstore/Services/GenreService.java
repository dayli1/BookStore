package ru.medvedev.bookstore.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.entities.Genre;
import ru.medvedev.bookstore.repositories.GenreRepository;

import java.util.List;

@Service
public class GenreService {

    @Autowired
    private GenreRepository repository;

    public long count(){return repository.count();}
    public List<Genre> getAll(){return repository.findAll();}
}
