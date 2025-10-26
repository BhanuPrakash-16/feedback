package klu.modal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import klu.repository.UsersRepository;

@Service
public class UsersManager {
    @Autowired
    private UsersRepository UR;
    @Autowired
    private EmailManager EM;
    @Autowired
    private JWTManager JWT;

    public String addUsers(Users U) {
        if (UR.validateEmail(U.getEmail()) > 0) {
            return "401::Email Id already existed";
        }
        UR.save(U);
        return "200::User Registered Successfully";
    }

    public String recoverPassword(String email) {
        Users U = UR.findById(email).orElse(null);
        if (U == null) {
            return "404::Email not found";
        }
        String message = String.format("Dear %s \n\n Your Password is: %s", U.getFullname(), U.getPassword());
        return EM.sendEmail(U.getEmail(), "Grievance Portal Recovered Password", message);
    }

    public String validateCredentials(String email, String password) {
        if (UR.validateCredentials(email, password) > 0) {
            String token = JWT.generateToken(email);
            Users user = UR.findById(email).orElseThrow();
            String role = user.getRole() == 1 ? "admin" : "user";
            return "200::" + token + "::" + user.getFullname() + "::" + role;
        } else {
            return "401::Invalid Credentials";
        }
    }

    public String getFullname(String token) {
        String email = JWT.validateToken(token);
        if ("401".equals(email)) {
            return "401::Token Expired";
        }
        Users U = UR.findById(email).orElse(null);
        return U != null ? U.getFullname() : "404::User not found";
    }
}