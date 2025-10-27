package com.example.pets.controller;

import com.example.pets.model.Pet;
import com.example.pets.service.PetService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pets")
@CrossOrigin(origins = "*")
public class PetController {

private PetService petservice;

    public PetController(PetService perservice) {
        this.petservice = perservice;
    }

   @PostMapping
   List<Pet> create(@RequestBody Pet pet){
     return petservice.create(pet);

   }
    @GetMapping
    List<Pet> list(){
        return petservice.list();
    }

    @DeleteMapping("{id}")
    List<Pet> delete(@PathVariable("id") Long id){
        return petservice.delete(id);

    }

    @PutMapping
    List<Pet> update(@RequestBody Pet pet){
        return petservice.update(pet);

    }
}
