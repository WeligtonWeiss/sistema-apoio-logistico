package br.com.apoio_logistico.dto;

public record PassengerDashboardResponse(
        String passengerName,
        String seatCode,
        String mealName,
        String notes
) {}