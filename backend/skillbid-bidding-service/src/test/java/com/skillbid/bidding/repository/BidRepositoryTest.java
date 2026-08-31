package com.skillbid.bidding.repository;

import com.skillbid.bidding.entity.BidEntity;
import com.skillbid.bidding.entity.BidStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.TestPropertySource;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.datasource.url=jdbc:h2:mem:bidding_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class BidRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private BidRepository repository;

    @Test
    void shouldSaveAndFindBidsByProjectId() {
        UUID projectId = UUID.randomUUID();
        UUID freelancerId = UUID.randomUUID();
        BidEntity bid = BidEntity.builder()
                .projectId(projectId)
                .freelancerId(freelancerId)
                .amount(new BigDecimal("1800.00"))
                .deliveryDays(10)
                .coverLetter("Detailed pitch")
                .status(BidStatus.PROPOSED)
                .build();

        entityManager.persistAndFlush(bid);

        List<BidEntity> bids = repository.findByProjectId(projectId);

        assertEquals(1, bids.size());
        assertEquals(new BigDecimal("1800.00"), bids.get(0).getAmount());
    }
}
