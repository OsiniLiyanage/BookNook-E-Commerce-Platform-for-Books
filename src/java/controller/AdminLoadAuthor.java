/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Author;
import hibernate.Book;
import hibernate.HibernateUtil;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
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

/**
 *
 * @author acer
 */
@WebServlet(name = "AdminLoadAuthor", urlPatterns = {"/AdminLoadAuthor"})
public class AdminLoadAuthor extends HttpServlet {

 @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Get all authors
            Criteria authorCriteria = s.createCriteria(Author.class);
            List<Author> authorList = authorCriteria.list();

            // Get all books to calculate stats
            Criteria bookCriteria = s.createCriteria(Book.class);
            List<Book> bookList = bookCriteria.list();

            // Map to hold author  Statistics
            Map<Integer, AuthorStats> statsMap = new HashMap<>();

            for (Book book : bookList) {
                Author author = book.getAuthor();
                if (author == null) continue;

                statsMap.putIfAbsent(author.getId(), new AuthorStats(author));

                AuthorStats stats = statsMap.get(author.getId());
                stats.bookCount++;
                stats.totalStock += book.getQty();
                
                if (book.getGenre() != null && !stats.genres.contains(book.getGenre().getName())) {
                    stats.genres.add(book.getGenre().getName());
                }
            }

            // Build response list
            List<AuthorReportData> reportData = new ArrayList<>();
            for (Author author : authorList) {
                AuthorStats stats = statsMap.getOrDefault(author.getId(), new AuthorStats(author));
                reportData.add(new AuthorReportData(author, stats));
            }

            Gson gson = new Gson();
            responseObject.add("authorList", gson.toJsonTree(reportData));
            responseObject.addProperty("totalAuthors", reportData.size());
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load author report.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }

    // Helper class for stats
    private static class AuthorStats {
        Author author;
        int bookCount = 0;
        int totalStock = 0;
        
        List<String> genres = new ArrayList<>();

        public AuthorStats(Author author) {
            this.author = author;
        }
    }

    // Data transfer object for JSON
    private static class AuthorReportData {
        int id;
        String name;
        int bookCount;
        int totalStock;
        String genres;
        

        public AuthorReportData(Author author, AuthorStats stats) {
            this.id = author.getId();
            this.name = author.getName();
            this.bookCount = stats.bookCount;
            this.totalStock = stats.totalStock;
            this.genres = String.join(", ", stats.genres);
            
        }
    }
    
}
