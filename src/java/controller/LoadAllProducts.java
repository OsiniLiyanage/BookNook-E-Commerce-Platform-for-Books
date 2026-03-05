/*
 * LoadAllProducts.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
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

@WebServlet(name = "LoadAllProducts", urlPatterns = {"/LoadAllProducts"})
public class LoadAllProducts extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Gson gson = new Gson();

        try {
            // Fetch all books
            Criteria criteria = s.createCriteria(Book.class);
            List<Book> bookList = criteria.list();

            
            responseObject.add("bookList", gson.toJsonTree(bookList));
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load all products.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}