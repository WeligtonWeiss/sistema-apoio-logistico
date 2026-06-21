package br.com.apoio_logistico.controller;

import br.com.apoio_logistico.dto.CheckInResponse;
import br.com.apoio_logistico.dto.MealSelectionRequest;
import br.com.apoio_logistico.dto.SelectSeatRequest;
import br.com.apoio_logistico.dto.StartCheckInRequest;
import br.com.apoio_logistico.mapper.CheckInMapper;
import br.com.apoio_logistico.service.CheckInService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/checkin")
public class CheckInController {

    @Autowired
    private CheckInService service;

    @Autowired
    private CheckInMapper mapper;

    @PostMapping("/start")
    public CheckInResponse start(@Valid @RequestBody StartCheckInRequest request) {
        return mapper.toResponse(service.startCheckIn(request.locator()));
    }

    @PostMapping("/{id}/seat")
    public CheckInResponse seat(@PathVariable Long id, @Valid @RequestBody SelectSeatRequest request) {

        return mapper.toResponse(service.selectSeat(id, request.seatCode()));
    }

    @PostMapping("/{id}/meal")
    public CheckInResponse meal(@PathVariable Long id, @Valid @RequestBody MealSelectionRequest request) {

        return mapper.toResponse(service.selectMeal(id, request.mealId(), request.notes()));
    }

    @PostMapping("/{id}/confirm")
    public CheckInResponse confirm(@PathVariable Long id) {
        return mapper.toResponse(service.confirm(id));
    }

    @GetMapping("/{id}")
    public CheckInResponse getById(@PathVariable Long id) {

        return mapper.toResponse(service.getById(id));
    }
}
