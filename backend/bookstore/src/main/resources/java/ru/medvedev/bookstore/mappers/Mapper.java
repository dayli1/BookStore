package ru.medvedev.bookstore.mappers;

public interface Mapper<T, E> {
    T toDto(E entity);
}

