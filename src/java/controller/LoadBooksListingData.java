/*
 * LoadBookListingData.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author acer
 */
@WebServlet(name = "LoadBooksListingData", urlPatterns = {"/LoadBooksListingData"})
public class LoadBooksListingData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Get current user from session
            HttpSession session = request.getSession();
            User user = (User) session.getAttribute("user");
            if (user == null) {
                responseObject.addProperty("message", "Session expired. Please log in again.");
                response.setContentType("application/json");
                response.getWriter().write(new Gson().toJson(responseObject));
                return;
            }

            // Fetch books added by this user
            Criteria criteria = s.createCriteria(Book.class);
            criteria.add(Restrictions.eq("user", user));
            List<Book> bookList = criteria.list();

            // Format data for JSON response
            SimpleDateFormat sdf = new SimpleDateFormat("MMM dd, yyyy");

            Gson gson = new Gson();
            responseObject.add("bookList", gson.toJsonTree(bookList, List.class));
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load your book listings.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }
}