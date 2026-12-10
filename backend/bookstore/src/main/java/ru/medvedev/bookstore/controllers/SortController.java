package ru.medvedev.bookstore.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.medvedev.bookstore.entities.Sorts;
import ru.medvedev.bookstore.repositories.SortRepository;

import java.util.List;

@RestController
@RequestMapping("/api/sort")
public class SortController {
    @Autowired
    private SortRepository sortRepository;

    @GetMapping("/all")
    public List<Sorts> getAllSorts(){
        return sortRepository.findAll();
    }
}
