/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import hibernate.Author;
import hibernate.Book;
import hibernate.Genre;
import hibernate.HibernateUtil;
import hibernate.Language;
import hibernate.Publisher;
import hibernate.Status;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Dilhara
 */
@WebServlet(name = "LoadHomeData", urlPatterns = {"/LoadHomeData"})
public class LoadHomeData extends HttpServlet {
    private static final int ACTIVE_STATUS_ID = 2;

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // === Load All Genres ===
            Criteria c1 = s.createCriteria(Genre.class);
            List<Genre> genreList = c1.list();
            responseObject.add("genreList", gson.toJsonTree(genreList));
            
            //=== Load All Author ===
            Criteria c3 = s.createCriteria(Author.class);
            List<Author> authorList = c3.list();
            responseObject.add("authorList", gson.toJsonTree(authorList));
            
             //=== Load All languages ===
            Criteria c4 = s.createCriteria(Language.class);
            List<Language> languageList = c4.list();
            responseObject.add("languageList", gson.toJsonTree(languageList));
            
            //=== Load All publishers===
            Criteria c5 = s.createCriteria(Publisher.class);
            List<Publisher> publisherList = c5.list();
            responseObject.add("publisherList", gson.toJsonTree(publisherList));

            // === Load All Active Books (for newArrivals, etc) ===
            Criteria c2 = s.createCriteria(Book.class);
            Status status = (Status) s.get(Status.class, ACTIVE_STATUS_ID);
            c2.add(Restrictions.eq("status", status));
            c2.addOrder(Order.desc("id"));
             c2.setMaxResults(8); // optional: limit to 8 new arrivals
            List<Book> productList = c2.list();

            for (Book book : productList) {
                book.setUser(null);
            }
            responseObject.add("productList", gson.toJsonTree(productList));

            // === NEW: Load Books by Genre (for sidebar) ===
            JsonObject genreBookMap = new JsonObject();
            for (Genre genre : genreList) {
                Criteria bookCriteria = s.createCriteria(Book.class);
                bookCriteria.add(Restrictions.eq("genre", genre));
                bookCriteria.add(Restrictions.eq("status", status));
                List<Book> booksInGenre = bookCriteria.list();

                JsonArray bookArray = new JsonArray();
                for (Book book : booksInGenre) {
                    book.setUser(null); // avoid circular references
                    JsonObject bookObj = new JsonObject();
                    bookObj.addProperty("id", book.getId());
                    bookObj.addProperty("title", book.getTitle());
                    // Only send minimal data needed for sidebar
                    bookArray.add(bookObj);
                }
                genreBookMap.add(String.valueOf(genre.getId()), bookArray);
            }
            responseObject.add("genreBookMap", genreBookMap);

            // === Success ===
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Error loading data");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }
}