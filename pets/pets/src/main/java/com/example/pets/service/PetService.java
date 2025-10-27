package com.example.pets.service;

import com.example.pets.model.Pet;
import com.example.pets.repository.PetRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PetService {

    PetRepository petrepo;

    public PetService(PetRepository petrepo) {
        this.petrepo = petrepo;
    }

    public List<Pet> create(Pet pet){
       petrepo.save(pet);
       return list();
    }

    public List<Pet> list(){
        Sort sort = Sort.by("name").ascending();
        return petrepo.findAll(sort);
    }

    public List<Pet> update(Pet pet){

        petrepo.save(pet);
        return list();

    }

    public List<Pet> delete(Long id){

        petrepo.deleteById(id);
        return list();

    }
}
