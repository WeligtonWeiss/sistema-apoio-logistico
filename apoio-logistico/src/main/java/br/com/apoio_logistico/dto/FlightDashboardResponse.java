package br.com.apoio_logistico.dto;

import java.util.List;

public record FlightDashboardResponse(

        Long flightId,

        String flightCode,

        Integer totalPassengers,

        List<SeatDashboardResponse> seats,

        List<MealCountResponse> mealCounts,

        List<PassengerDashboardResponse> passengers,

        DashboardInsightResponse insights

) {}
