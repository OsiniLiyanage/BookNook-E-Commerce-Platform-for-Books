/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Admin;
import hibernate.Book;
import hibernate.Genre;
import hibernate.HibernateUtil;
import hibernate.Language;
import hibernate.Status;
import java.io.IOException;
import java.io.PrintWriter;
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
@WebServlet(name = "AdminLoadBooks", urlPatterns = {"/AdminLoadBooks"})
public class AdminLoadBooks extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        Criteria c1 = s.createCriteria(Book.class);
        List<Book> bookList = c1.list();

        Criteria c2 = s.createCriteria(Status.class);
        List<Status> statusList = c2.list();
        
        Gson gson = new Gson();

        responseObject.add("bookList", gson.toJsonTree(bookList));
        responseObject.add("statusList", gson.toJsonTree(statusList));
       
       

        responseObject.addProperty("status", true);

        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);

        s.close();


    }
    
    
    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Parse JSON input
            JsonObject requestJson = gson.fromJson(request.getReader(), JsonObject.class);
            int bookId = requestJson.get("bookId").getAsInt();

            // Validate book ID
            if (bookId <= 0) {
                responseObject.addProperty("message", "Invalid Book ID.");
            } else {
               
                    // Load the book
                    Book book = (Book) s.get(Book.class, bookId);
                    if (book == null) {
                        responseObject.addProperty("message", "Book not found.");
                    } else { //we have the book similler to that id
                        // Get current status
                        String currentStatus = book.getStatus().getValue();

                        // Determine new status
                        String newStatusValue = currentStatus.equalsIgnoreCase("Active") ? "Pending" : "Active";

                        // Load the Status entity by value
                        Criteria statusCriteria = s.createCriteria(Status.class);
                        statusCriteria.add(Restrictions.eq("value", newStatusValue));
                        Status newStatus = (Status) statusCriteria.uniqueResult();

                        if (newStatus == null) {
                            responseObject.addProperty("message", "Status configuration error.");
                        } else {
                            // Update book status
                            book.setStatus(newStatus);
                            s.beginTransaction();
                            s.update(book);
                            s.getTransaction().commit();

                            responseObject.addProperty("status", true);
                            responseObject.addProperty("message", "Book status updated to '" + newStatusValue + "'.");
                        }
                    }
                
            }
        } catch (Exception e) {
            e.printStackTrace();
            if (s.getTransaction() != null && s.getTransaction().isActive()) {
                s.getTransaction().rollback();
            }
            responseObject.addProperty("message", "An error occurred while updating status.");
        } finally {
            s.close();
        }

        // Send response
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }

    

}
