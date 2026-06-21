package br.com.apoio_logistico.repository;

import br.com.apoio_logistico.entity.MealOption;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MealOptionRepository extends JpaRepository<MealOption, Long> {
}
