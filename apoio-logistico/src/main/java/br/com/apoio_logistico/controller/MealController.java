package br.com.apoio_logistico.controller;

import br.com.apoio_logistico.dto.MealResponse;
import br.com.apoio_logistico.service.MealService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/meals")
public class MealController {

    @Autowired
    private MealService service;

    @GetMapping
    public List<MealResponse> getMeals() {

        return service.listAll()
                .stream()
                .map(meal -> new MealResponse(
                        meal.getId(),
                        meal.getName(),
                        meal.getDescription()
                ))
                .toList();
    }
}