package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.Services.OrderService;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.entities.Order;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/order")
public class OrderController {
    @Autowired
    private OrderService service;

    @PostMapping("/create")
    public ResponseEntity<Boolean> create(@RequestBody Order order){
        boolean result = service.create(order);

        if(result)
            return ResponseEntity.ok().build();

        return ResponseEntity.badRequest().build();
    }

    @GetMapping("/count")
    public Long getAllCount(){return service.getAllCount();}

    @GetMapping("/all")
    public List<OrderDto> getAll(){return service.getAll();}

    @PatchMapping(value = "/confirm/{id}")
    public ResponseEntity<Boolean> confirm(@PathVariable Long id){
        boolean confirmed = service.confirm(id);

        if(!confirmed)
            return ResponseEntity.noContent().build();

        return ResponseEntity.ok().body(true);
    }

    @PatchMapping(value = "/cancel/{id}")
    public ResponseEntity<Boolean> cancel(@PathVariable Long id){
        boolean confirmed = service.cancel(id);

        if(!confirmed)
            return ResponseEntity.noContent().build();

        return ResponseEntity.ok().body(true);
    }
}
