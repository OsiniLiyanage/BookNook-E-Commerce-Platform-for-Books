/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Author;
import hibernate.Book;
import hibernate.Genre;
import hibernate.Language;
import hibernate.Publisher;
import hibernate.Status;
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
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author acer
 */
@WebServlet(name = "SearchProducts", urlPatterns = {"/SearchProducts"})
public class SearchProducts extends HttpServlet {
    private static final int MAX_RESULT = 8;
    private static final int ACTIVE_ID = 2;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        JsonObject requestJsonObject = gson.fromJson(request.getReader(), JsonObject.class);
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Criteria c1 = s.createCriteria(Book.class);

        // Filter by author name
        if (requestJsonObject.has("authorName") && !requestJsonObject.get("authorName").getAsString().trim().isEmpty()) {
            String authorName = requestJsonObject.get("authorName").getAsString();
            Criteria c2 = s.createCriteria(Author.class);
            c2.add(Restrictions.eq("name", authorName));
            Author author = (Author) c2.uniqueResult();
            if (author != null) {
                c1.add(Restrictions.eq("author", author));
            }
        }

        // Filter by genre name
        if (requestJsonObject.has("genreName") && !requestJsonObject.get("genreName").getAsString().trim().isEmpty()) {
            String genreName = requestJsonObject.get("genreName").getAsString();
            Criteria c3 = s.createCriteria(Genre.class);
            c3.add(Restrictions.eq("name", genreName));
            Genre genre = (Genre) c3.uniqueResult();
            if (genre != null) {
                c1.add(Restrictions.eq("genre", genre));
            }
        }

        // Filter by publisher name
        if (requestJsonObject.has("publisherName") && !requestJsonObject.get("publisherName").getAsString().trim().isEmpty()) {
            String publisherName = requestJsonObject.get("publisherName").getAsString();
            Criteria c4 = s.createCriteria(Publisher.class);
            c4.add(Restrictions.eq("name", publisherName));
            Publisher publisher = (Publisher) c4.uniqueResult();
            if (publisher != null) {
                c1.add(Restrictions.eq("publisher", publisher));
            }
        }

        // Filter by language name
        if (requestJsonObject.has("languageName") && !requestJsonObject.get("languageName").getAsString().trim().isEmpty()) {
            String languageName = requestJsonObject.get("languageName").getAsString();
            Criteria c5 = s.createCriteria(Language.class);
            c5.add(Restrictions.eq("name", languageName));
            Language language = (Language) c5.uniqueResult();
            if (language != null) {
                c1.add(Restrictions.eq("language", language));
            }
        }

        // Price filter
        if (requestJsonObject.has("minPrice") && requestJsonObject.has("maxPrice")) {
            try {
                double minPrice = requestJsonObject.get("minPrice").getAsDouble();
                double maxPrice = requestJsonObject.get("maxPrice").getAsDouble();
                if (minPrice >= 0 && maxPrice >= minPrice) {
                    c1.add(Restrictions.ge("price", minPrice));
                    c1.add(Restrictions.le("price", maxPrice));
                }
            } catch (Exception e) {
                // Ignore invalid price
            }
        }

        // Page count filter
        if (requestJsonObject.has("minPage") && requestJsonObject.has("maxPage")) {
            try {
                int minPage = requestJsonObject.get("minPage").getAsInt();
                int maxPage = requestJsonObject.get("maxPage").getAsInt();
                if (minPage >= 0 && maxPage >= minPage) {
                    c1.add(Restrictions.ge("num_pages", minPage));
                    c1.add(Restrictions.le("num_pages", maxPage));
                }
            } catch (Exception e) {
                // Ignore invalid page range
            }
        }

        // Sort
        if (requestJsonObject.has("sortValue")) {
            String sortValue = requestJsonObject.get("sortValue").getAsString();
            switch (sortValue) {
                case "Sort by Latest":
                    c1.addOrder(Order.desc("id"));
                    break;
                case "Sort by Oldest":
                    c1.addOrder(Order.asc("id"));
                    break;
                case "Sort by Name":
                    c1.addOrder(Order.asc("title"));
                    break;
                case "Sort by Price":
                    c1.addOrder(Order.asc("price"));
                    break;
            }
        }

        // Only active books
        Status status = (Status) s.get(Status.class, ACTIVE_ID);
        if (status != null) {
            c1.add(Restrictions.eq("status", status));
        } else {
            responseObject.addProperty("message", "Active status not found in database");
            response.getWriter().write(gson.toJson(responseObject));
            s.close();
            return;
        }

        // Total count before pagination
        responseObject.addProperty("allProductCount", c1.list().size());

        // Pagination
       
       if (requestJsonObject.has("firstResult")) {
            int firstResult = requestJsonObject.get("firstResult").getAsInt();
            c1.setFirstResult(firstResult);
            c1.setMaxResults(SearchProducts.MAX_RESULT);
        }

        // Execute query
        List<Book> productList = c1.list();
        for (Book book : productList) {
            book.setUser(null); // Avoid circular JSON
        }

        s.close();

        // Build response
        responseObject.add("productList", gson.toJsonTree(productList));
        responseObject.addProperty("status", true);
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}