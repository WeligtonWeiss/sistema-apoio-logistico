package br.com.apoio_logistico.service;

import br.com.apoio_logistico.dto.*;
import br.com.apoio_logistico.entity.CheckIn;
import br.com.apoio_logistico.repository.CheckInRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final CheckInRepository repository;

    public FlightDashboardResponse getDashboard(Long flightId) {

        List<CheckIn> checkIns = repository.findByTicketFlightIdAndConfirmedTrue(flightId);

        if (checkIns.isEmpty()) {
            throw new RuntimeException("Nenhum check-in confirmado encontrado");
        }

        String flightCode = checkIns.get(0)
                .getTicket()
                .getFlight()
                .getCode();

        List<SeatDashboardResponse> seats = checkIns.stream()
                .map(checkIn ->
                        new SeatDashboardResponse(
                                checkIn.getSeatCode(),
                                checkIn.getTicket().getPassengerName(),
                                checkIn.getMeal().getName(),
                                checkIn.getNotes()
                        )
                )
                .toList();

        Map<String, Long> groupedMeals = checkIns.stream()
                .collect(Collectors.groupingBy(checkIn ->
                                checkIn.getMeal()
                                        .getName(),
                                Collectors.counting()
                        )
                );

        List<MealCountResponse> mealCounts = groupedMeals.entrySet()
                .stream()
                .map(entry ->
                        new MealCountResponse(
                                entry.getKey(),
                                entry.getValue()
                        )
                )
                .toList();

        List<PassengerDashboardResponse> passengers = checkIns.stream()
                .map(checkIn ->
                        new PassengerDashboardResponse(
                                checkIn.getTicket().getPassengerName(),
                                checkIn.getSeatCode(),
                                checkIn.getMeal().getName(),
                                checkIn.getNotes()
                        )
                )
                .toList();

        Map.Entry<String, Long> mostPopularMeal =
                groupedMeals.entrySet()
                        .stream()
                        .max(Map.Entry.comparingByValue())
                        .orElseThrow();

        long noMealCount =
                checkIns.stream()
                        .filter(checkIn ->
                                checkIn.getMeal()
                                        .getName()
                                        .equalsIgnoreCase(
                                                "Não desejo refeição"
                                        )
                        )
                        .count();

        double noMealPercentage = (double) noMealCount * 100 / checkIns.size();

        DashboardInsightResponse insights = new DashboardInsightResponse(
                mostPopularMeal.getKey(),
                mostPopularMeal.getValue(),
                noMealPercentage,
                noMealCount
        );

        return new FlightDashboardResponse(
                flightId,
                flightCode,
                checkIns.size(),
                seats,
                mealCounts,
                passengers,
                insights
        );
    }
}
