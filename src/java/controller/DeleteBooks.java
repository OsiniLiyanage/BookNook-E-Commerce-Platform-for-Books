/*
 * DeleteBook.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.OrderItems;
import hibernate.User;
import java.io.IOException;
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
@WebServlet(name = "DeleteBooks", urlPatterns = {"/DeleteBooks"})
public class DeleteBooks extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Gson gson = new Gson();
        try {
            // Parse JSON input

            JsonObject requestJson = gson.fromJson(request.getReader(), JsonObject.class);
            int bookId = requestJson.get("bookId").getAsInt();

            // Validate book ID
            if (bookId <= 0) {
                responseObject.addProperty("message", "Invalid Book ID.");
                sendResponse(response, gson, responseObject);
                return;
            }

            // Get current user from session
            HttpSession session = request.getSession();
            User user = (User) session.getAttribute("user");
            if (user == null) {
                responseObject.addProperty("message", "Session expired. Please log in again.");
                sendResponse(response, gson, responseObject);
                return;
            }

            // Load the book
            Book book = (Book) s.get(Book.class, bookId);
            if (book == null) {
                responseObject.addProperty("message", "Book not found.");
                sendResponse(response, gson, responseObject);
                return;
            }

            // Check if this book has been ordered (exists in OrderItems)
            Criteria orderItemCriteria = s.createCriteria(OrderItems.class);
            orderItemCriteria.add(Restrictions.eq("book.id", bookId));
            if (!orderItemCriteria.list().isEmpty()) {
                responseObject.addProperty("message", "Cannot delete this book because it has order history.");
                sendResponse(response, gson, responseObject);
                return;
            }

            // Safe to delete
            s.beginTransaction();
            s.delete(book);
            s.getTransaction().commit();

            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Book deleted successfully.");

        } catch (Exception e) {
            e.printStackTrace();
            if (s.getTransaction() != null && s.getTransaction().isActive()) {
                s.getTransaction().rollback();
            }
            responseObject.addProperty("message", "An error occurred while deleting the book.");
        } finally {
            s.close();
        }

        sendResponse(response, gson, responseObject);
    }

    // Helper method to send JSON response
    private void sendResponse(HttpServletResponse response, Gson gson, JsonObject responseObject)
            throws IOException {
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}
