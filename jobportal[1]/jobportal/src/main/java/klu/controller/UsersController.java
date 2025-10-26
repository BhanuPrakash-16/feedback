package klu.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import klu.modal.Users;
import klu.modal.UsersManager;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UsersController {
    @Autowired
    private UsersManager UM;

    @PostMapping("/signup")
    public String signup(@RequestBody Users U) {
        return UM.addUsers(U);
    }

    @GetMapping("/forgetpassword/{email}")
    public String forgetPassword(@PathVariable("email") String email) {
        return UM.recoverPassword(email);
    }

    @PostMapping("/signin")
    public String signin(@RequestBody Users U) {
        return UM.validateCredentials(U.getEmail(), U.getPassword());
    }

    @PostMapping("/getfullname")
    public String getFullname(@RequestBody Map<String, String> data) {
        String token = data.get("csrid"); // Assuming csrid is the JWT token
        return UM.getFullname(token);
    }
}