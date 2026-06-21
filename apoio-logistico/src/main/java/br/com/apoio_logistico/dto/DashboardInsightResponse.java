package br.com.apoio_logistico.dto;

public record DashboardInsightResponse(

        String mostPopularMeal,

        Long mostPopularMealCount,

        Double noMealPercentage,

        Long mealsSaved

) {}