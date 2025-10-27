package com.example.pets.repository;

import com.example.pets.model.Pet;
import org.springframework.data.domain.Sort;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface PetRepository extends CrudRepository<Pet,Long> {
    List<Pet> findAll(Sort sort);
}
