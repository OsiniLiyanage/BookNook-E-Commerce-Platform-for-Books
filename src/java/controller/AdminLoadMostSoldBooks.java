/*
 * AdminLoadMostSoldBooks.java
 * Compatible with Java 7 (no lambdas)
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.OrderItems;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

@WebServlet(name = "AdminLoadMostSoldBooks", urlPatterns = {"/AdminLoadMostSoldBooks"})
public class AdminLoadMostSoldBooks extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Get all order items
            Criteria itemsCriteria = s.createCriteria(OrderItems.class);
            List<OrderItems> orderItemsList = itemsCriteria.list();

            // Map to hold total quantity per book
            Map<Integer, BookSales> salesMap = new HashMap<>();

            for (OrderItems item : orderItemsList) {
                Book book = item.getBook();
                if (book == null) continue;

                if (!salesMap.containsKey(book.getId())) {
                    salesMap.put(book.getId(), new BookSales(book));
                }
                BookSales sales = salesMap.get(book.getId());
                sales.totalQty += item.getQty();
            }

            // Convert map values to list
            List<BookSales> topBooks = new ArrayList<>(salesMap.values());

            // Sort using Comparator (Java 7 style)
            Collections.sort(topBooks, new Comparator<BookSales>() {
                @Override
                public int compare(BookSales a, BookSales b) {
                    return Integer.compare(b.totalQty, a.totalQty); // Descending order
                }
            });

            // Keep only top 5
            if (topBooks.size() > 5) {
                topBooks = topBooks.subList(0, 5);
            }

            Gson gson = new Gson();
            responseObject.add("topBooks", gson.toJsonTree(topBooks));
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load most sold books.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }

    // Helper class for JSON response
    private static class BookSales {
        int id;
        String title;
        int totalQty;

        public BookSales(Book book) {
            this.id = book.getId();
            this.title = book.getTitle();
            this.totalQty = 0;
        }
    }
}