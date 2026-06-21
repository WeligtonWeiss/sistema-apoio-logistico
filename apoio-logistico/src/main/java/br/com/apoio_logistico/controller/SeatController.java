package br.com.apoio_logistico.controller;

import br.com.apoio_logistico.dto.SeatResponse;
import br.com.apoio_logistico.service.SeatService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/flights")
public class SeatController {

    @Autowired
    private SeatService service;

    @GetMapping("/{flightId}/checkin/{checkInId}/seats")
    public List<SeatResponse> getSeats( @PathVariable Long flightId, @PathVariable Long checkInId ) {

        return service.getSeatsByFlight(flightId, checkInId);
    }
}