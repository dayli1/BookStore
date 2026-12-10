package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.medvedev.bookstore.entities.Sorts;
import ru.medvedev.bookstore.repositories.SortRepository;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/sort")
public class SortController {
    @Autowired
    private SortRepository sortRepository;

    @GetMapping("/all")
    public List<Sorts> getAllSorts(){
        List<Sorts> sorts = sortRepository.findAll();
        log.info("Список сортировок отдан: {} шт.", sorts.size());
        return sorts;
    }
}
