/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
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
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.ObjectNotFoundException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Dilhara
 */
@WebServlet(name = "LoadSingleProduct", urlPatterns = {"/LoadSingleProduct"})
public class LoadSingleProduct extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        String bookId = request.getParameter("id");
        if (Util.isInteger(bookId)) {
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            try {
                Book currentBook = (Book) s.get(Book.class, Integer.valueOf(bookId));
                if (currentBook.getStatus().getValue().equals("Active")) {
                    currentBook.getUser().setEmail(null);
                    currentBook.getUser().setMobile(null);
                    currentBook.getUser().setPassword(null);
                    currentBook.getUser().setVerification(null);
                    currentBook.getUser().setId(-1);
                    currentBook.getUser().setRegistration_date(null);

                    // similar-author-data
                    Criteria c1 = s.createCriteria(Book.class);
                    c1.add(Restrictions.eq("author", currentBook.getAuthor())); // Same author
                    c1.add(Restrictions.ne("id", currentBook.getId()));          // Exclude current book
                       
                    c1.setMaxResults(6);
                    List<Book> similarBooks = c1.list();
                    
                    for (Book similarBook : similarBooks) {
                        System.out.println(similarBook.getTitle());
                        System.out.println(similarBook.getAuthor().getName());
                        
                    }
                    
                    for (Book sb : similarBooks) {
                        sb.getUser().setEmail(null);
                        sb.getUser().setMobile(null);
                        sb.getUser().setPassword(null);
                        sb.getUser().setVerification(null);
                        sb.getUser().setId(-1);
                        sb.getUser().setRegistration_date(null);
                    }

                    // similar-author-data-end
                    responseObject.add("book", gson.toJsonTree(currentBook));
                    responseObject.add("similarBooks", gson.toJsonTree(similarBooks));
                    responseObject.addProperty("status", true);
                } else {
                    responseObject.addProperty("message", "Book Not Found!");
                }
            } catch (Exception e) {
                responseObject.addProperty("message", "Book Not Found!");
            }
        }

        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }
}