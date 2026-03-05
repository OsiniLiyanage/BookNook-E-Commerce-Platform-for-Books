/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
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
@WebServlet(name = "SearchBooks", urlPatterns = {"/SearchBooks"})
public class SearchBooks extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        String query = request.getParameter("q");
        if (query == null || query.trim().isEmpty()) {
            responseObject.addProperty("message", "Search query cannot be empty.");
            sendResponse(response, responseObject);
            return;
        }

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Fetch books matching the search query
            Criteria criteria = s.createCriteria(Book.class);
            criteria.add(Restrictions.or(
                Restrictions.like("title", "%" + query + "%"),
                Restrictions.like("author.name", "%" + query + "%")
            ));
            List<Book> books = criteria.list();

            Gson gson = new Gson();
            responseObject.add("books", gson.toJsonTree(books));
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load search results.");
        } finally {
            s.close();
        }

        sendResponse(response, responseObject);
    }

    private void sendResponse(HttpServletResponse response, JsonObject responseObject) throws IOException {
        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }
}