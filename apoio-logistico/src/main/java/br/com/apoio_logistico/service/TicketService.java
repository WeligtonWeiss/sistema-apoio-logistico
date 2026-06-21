package br.com.apoio_logistico.service;

import br.com.apoio_logistico.entity.Ticket;
import br.com.apoio_logistico.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TicketService {

    @Autowired
    private TicketRepository repository;


    public Ticket getByLocator(String locator) {
        return repository.findByLocator(locator)
                .orElseThrow(() -> new RuntimeException("Localizador inválido"));
    }
}
