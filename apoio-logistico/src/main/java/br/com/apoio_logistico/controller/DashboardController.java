package br.com.apoio_logistico.controller;

import br.com.apoio_logistico.dto.FlightDashboardResponse;
import br.com.apoio_logistico.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService service;

    @GetMapping("/flight/{flightId}")
    public FlightDashboardResponse getDashboard(@PathVariable Long flightId) {

        return service.getDashboard(flightId);
    }
}