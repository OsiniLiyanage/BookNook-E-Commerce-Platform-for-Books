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
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author acer
 */
@WebServlet(name = "AdminLoadUsers", urlPatterns = {"/AdminLoadUsers"})
public class AdminLoadUsers extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Gson gson = new Gson();

        try {
            // Create criteria for filtering verified users
            Criteria c1 = s.createCriteria(User.class);
            c1.add(Restrictions.eq("verification", "Verified")); // Filter by verification status

            // Get the list of verified users
            List<User> userList = c1.list();

            // Count the total number of verified users
            int userCount = userList.size();

            

            // Add the user list and count to the response
            responseObject.addProperty("userCount", userCount);
            responseObject.add("userList", gson.toJsonTree(userList));

            // Set success status
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load verified users.");
        } finally {
            s.close();
        }

        // Convert response object to JSON string and send it
        String jsonResponse = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(jsonResponse);
    }
}