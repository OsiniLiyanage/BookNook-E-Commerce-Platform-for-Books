/*
 * AddToWishlist.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.User;
import hibernate.Wishlist;
import java.io.IOException;
import java.util.ArrayList;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AddToWishlist", urlPatterns = {"/AddToWishlist"})
public class AddToWishlist extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String prIdStr = request.getParameter("prId");
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        // Validate product ID
        if (prIdStr == null || prIdStr.trim().isEmpty()) {
            responseObject.addProperty("message", "Product ID is required.");
        } else if (!prIdStr.matches("\\d+")) {
            responseObject.addProperty("message", "Invalid Product ID.");
        } else {
            int bookId = Integer.parseInt(prIdStr);

            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Transaction tr = s.beginTransaction();

            // Load the book
            Book book = (Book) s.get(Book.class, bookId);
            if (book == null) {
                responseObject.addProperty("message", "Book not found.");
            } else {
                User user = (User) request.getSession().getAttribute("user");

                if (user != null) {
                    // Logged-in user: Save to DB
                    Criteria criteria = s.createCriteria(Wishlist.class);
                    criteria.add(Restrictions.eq("user", user));
                    criteria.add(Restrictions.eq("book", book));
                    if (criteria.list().isEmpty()) {
                        // Not already in wishlist
                        Wishlist wishlist = new Wishlist();
                        wishlist.setUser(user);
                        wishlist.setBook(book);
                        s.save(wishlist);
                        tr.commit();
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Book added to wishlist.");
                    } else {
                        responseObject.addProperty("message", "This book is already in your wishlist.");
                    }
                } else {
                    // Guest: Save in session
                    HttpSession session = request.getSession();
                    @SuppressWarnings("unchecked")
                    ArrayList<Wishlist> sessionWishlist = (ArrayList<Wishlist>) session.getAttribute("sessionWishlist");

                    if (sessionWishlist == null) {
                        sessionWishlist = new ArrayList<>();
                    }

                    // Check if already in session wishlist
                    boolean exists = false;
                    for (Wishlist w : sessionWishlist) {
                        if (w.getBook().getId() == bookId) {
                            exists = true;
                            break;
                        }
                    }

                    if (!exists) {
                        Wishlist wishlist = new Wishlist();
                        wishlist.setBook(book);
                        wishlist.setUser(null); // No user for session
                        sessionWishlist.add(wishlist);
                        session.setAttribute("sessionWishlist", sessionWishlist);
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Book added to wishlist.");
                    } else {
                        responseObject.addProperty("message", "This book is already in your wishlist.");
                    }
                }
            }
            s.close();
        }

        // Send response
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}