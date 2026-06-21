package br.com.apoio_logistico.service;

import br.com.apoio_logistico.entity.Flight;
import br.com.apoio_logistico.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class FlightService {

    @Autowired
    private FlightRepository repository;

    public Flight getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voo não encontrado"));
    }

    public Flight getByCode(String code) {
        return repository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Voo não encontrado"));
    }
}
