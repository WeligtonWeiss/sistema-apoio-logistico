package br.com.apoio_logistico.repository;

import br.com.apoio_logistico.entity.CheckIn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CheckInRepository extends JpaRepository<CheckIn, Long> {

    Optional<CheckIn> findByTicketId(Long ticketId);

    @Query("""
        SELECT c.seatCode
        FROM CheckIn c
        WHERE c.ticket.flight.id = :flightId
        AND c.seatCode IS NOT NULL
    """)
    List<String> findOccupiedSeatsByFlight(Long flightId);

    List<CheckIn> findByTicketFlightIdAndConfirmedTrue(Long flightId);
}
