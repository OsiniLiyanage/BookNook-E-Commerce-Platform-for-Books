/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Mail;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author acer
 */
@WebServlet(name = "SignUp", urlPatterns = {"/SignUp"})
public class SignUp extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

//        System.out.println("ok");
//mulinm ANA JSON CONTENT AKA gannw aka object karal
        Gson gson = new Gson();
//frontend ake ana data tika apit gann widi 4 k thiye. gson one is the best way.

//way 1 - request ake ana data tika json object akkt dagannw.
        JsonObject user = gson.fromJson(request.getReader(), JsonObject.class);

        String firstName = user.get("firstName").getAsString();
        String lastName = user.get("lastName").getAsString();
        String mobile = user.get("mobile").getAsString();
        final String email = user.get("email").getAsString();
        String password = user.get("password").getAsString();

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (firstName.isEmpty()) {
            responseObject.addProperty("message", "First name can not be empty!");

        } else if (lastName.isEmpty()) {
            responseObject.addProperty("message", "Last name can not be empty!");
        } else if (mobile.isEmpty()) {
            responseObject.addProperty("message", "mobile can not be empty!");
        } else if (!Util.isMobileValid(mobile)) {
            responseObject.addProperty("message", " Please write valid mobile!");
        } else if (email.isEmpty()) {
            responseObject.addProperty("message", " Email can not be empty!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", " password can not be empty!");

        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", " Please write valid Email!");
        } else if (!Util.isPasswordValid(password)) {
            responseObject.addProperty("message", " Please write valid password.MUST CONTAIN UPERCASE,LOWERCSE,NUM ANS SPECIAL CHARACTER!");
        } else {

            //hibernate save (insert query)
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();

//search if user already exist with email.
            Criteria criteria = s.createCriteria(User.class);
            criteria.add(Restrictions.eq("email", email));

            if (!criteria.list().isEmpty()) { //list akt data thibboth that means their is already a user.
                responseObject.addProperty("message", " user with this email already exist!");
            } else {

                User u = new User();
                u.setFirst_name(firstName);
                u.setLast_name(lastName);
                u.setMobile(mobile);
                u.setEmail(email);
                u.setPassword(password);
                //generate verification code
                final String verificationCode = Util.generateCode();
                u.setVerification(verificationCode);
                u.setRegistration_date(new Date());

                s.save(u);
                s.beginTransaction().commit();

                // hibernate save 
                //SEND Email
                //meka thread akakin karanne aluthenm a wade wenm karan one nisa..
                new Thread(new Runnable() {
                    @Override
                    public void run() {
                        Mail.sendMail(email, "BOOK NOOK - Verification", "<h1>" + verificationCode + "</h1>");
                    }
                }).start();
                //send email

                //create session basket
                HttpSession ses = request.getSession();
                ses.setAttribute("email", email);

                //create session basket
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "registration success. please check your email for the verfication code!");
            }

            s.close();

        }

        String responseText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responseText);

    }

}
