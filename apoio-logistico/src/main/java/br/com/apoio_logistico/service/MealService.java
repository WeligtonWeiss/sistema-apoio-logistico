package br.com.apoio_logistico.service;

import br.com.apoio_logistico.entity.MealOption;
import br.com.apoio_logistico.repository.MealOptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MealService {

    @Autowired
    private MealOptionRepository repository;

    public MealOption getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Refeição não encontrada"));
    }

    public List<MealOption> listAll() {
        return repository.findAll();
    }
}
