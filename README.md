# Ticketing
Yêu cầu: JDK 25, Maven, Docker.

    docker compose up -d
    mvn clean verify
    mvn -pl booking-service spring-boot:run   # tương tự cho service khác

Keycloak: http://localhost:8180 (admin/admin, chỉ dùng khi chạy local).
