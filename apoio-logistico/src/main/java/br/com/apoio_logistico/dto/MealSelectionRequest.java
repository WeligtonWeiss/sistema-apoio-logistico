package br.com.apoio_logistico.dto;

import jakarta.validation.constraints.NotNull;

public record MealSelectionRequest(
        @NotNull Long mealId,
        String notes
) {}
