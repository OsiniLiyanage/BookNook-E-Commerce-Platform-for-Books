/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.Status;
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
@WebServlet(name = "AdminLoadActiveBooks", urlPatterns = {"/AdminLoadActiveBooks"})
public class AdminLoadActiveBooks extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Load the "Active" status
            Criteria statusCriteria = s.createCriteria(Status.class);
            statusCriteria.add(Restrictions.eq("value", "Active"));
            Status activeStatus = (Status) statusCriteria.uniqueResult();

            if (activeStatus == null) {
                responseObject.addProperty("message", "Status 'Active' not found in database.");
            } else {
                // Get only books where status = Active
                Criteria bookCriteria = s.createCriteria(Book.class);
                bookCriteria.add(Restrictions.eq("status", activeStatus));
                List<Book> bookList = bookCriteria.list();

                // Count active books
                int activeBookCount = bookList.size();

                Gson gson = new Gson();

                // Add data to response
                responseObject.addProperty("activeBookCount", activeBookCount);
                responseObject.add("bookList", gson.toJsonTree(bookList));
                responseObject.addProperty("status", true);
            }
        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load active books.");
        } finally {
            s.close();
        }

        // Send response
        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }

}

