package com.ticket.booking;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;

class KeycloakRolesTest {
    @Test
    void mapsRealmRoles() {
        var jwt = Jwt.withTokenValue("t").header("alg", "none")
            .claim("realm_access", Map.of("roles", List.of("CUSTOMER"))).build();
        var result = new KeycloakRoles().convert(jwt);
        assertEquals("ROLE_CUSTOMER", result.iterator().next().getAuthority());
    }
}
