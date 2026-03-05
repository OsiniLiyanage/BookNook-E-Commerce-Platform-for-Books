/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Admin;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author acer
 */
@WebServlet(name = "AdminSignIn", urlPatterns = {"/AdminSignIn"})
public class AdminSignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject signIn = gson.fromJson(request.getReader(), JsonObject.class);

        String email = signIn.get("email").getAsString();
        String password = signIn.get("password").getAsString();

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (email.isEmpty()) {
            responseObject.addProperty("message", " Email can not be empty!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", " password can not be empty!");
        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", " Please write valid Email!");
        } else if (!Util.isPasswordValid(password)) {
            responseObject.addProperty("message", " Please write valid password.MUST CONTAIN UPERCASE,LOWERCSE,NUM AND SPECIAL CHARACTER!");
        } else {
            //search
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();

            Criteria c1 = s.createCriteria(Admin.class);
            Criterion crt1 = (Restrictions.eq("email", email));
            Criterion crt2 = (Restrictions.eq("password", password));
            c1.add(crt1); //add karnw kiyanne and
            c1.add(crt2);

            if (c1.list().isEmpty()) { //list akt data thibboth that means their is already a user.
                responseObject.addProperty("message", " invalid credentials!");
            } else {

                Admin a = (Admin) c1.list().get(0);
                responseObject.addProperty("status", true); //hariyt log wechc akek nisa api status aka true
                HttpSession ses = request.getSession(); //if else dekem session hadn nisa mek aliyt gathth.smart

            }
            s.close();

        }
        String responseText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responseText);

    }

}
