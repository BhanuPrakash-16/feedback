package klu.repository;

import klu.modal.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface UsersRepository extends JpaRepository<Users, String> {
    @Query("SELECT COUNT(U) FROM Users U WHERE U.email = :email")
    int validateEmail(@Param("email") String email);

    @Query("SELECT COUNT(U) FROM Users U WHERE U.email = :email AND U.password = :password")
    int validateCredentials(@Param("email") String email, @Param("password") String password);
}