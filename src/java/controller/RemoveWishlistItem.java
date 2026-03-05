/*
 * RemoveWishlistItem.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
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
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "RemoveWishlistItem", urlPatterns = {"/RemoveWishlistItem"})
public class RemoveWishlistItem extends HttpServlet {

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        String bookIdStr = request.getParameter("bookId");
        if (bookIdStr == null || !bookIdStr.matches("\\d+")) {
            responseObject.addProperty("message", "Invalid book ID.");
        } else {
            int bookId = Integer.parseInt(bookIdStr);

            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Transaction t = s.beginTransaction();

            User user = (User) request.getSession().getAttribute("user");

            if (user != null) {
                // DB: Remove from wishlist
                Criteria c = s.createCriteria(Wishlist.class);
                c.add(Restrictions.eq("user", user));
                c.add(Restrictions.eq("book.id", bookId));
                Wishlist w = (Wishlist) c.uniqueResult();

                if (w != null) {
                    s.delete(w);
                    t.commit();
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "Removed from wishlist.");
                } else {
                    responseObject.addProperty("message", "Item not found in wishlist.");
                }
            } else {
                // Session: Remove from session wishlist
                @SuppressWarnings("unchecked")
                ArrayList<Wishlist> sessionWishlist = (ArrayList<Wishlist>) request.getSession().getAttribute("sessionWishlist");
                if (sessionWishlist != null) {
                    Wishlist toRemove = null;
                    for (Wishlist w : sessionWishlist) {
                        if (w.getBook().getId() == bookId) {
                            toRemove = w;
                            break;
                        }
                    }
                    if (toRemove != null) {
                        sessionWishlist.remove(toRemove);
                        request.getSession().setAttribute("sessionWishlist", sessionWishlist);
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Removed from wishlist.");
                    } else {
                        responseObject.addProperty("message", "Item not found.");
                    }
                } else {
                    responseObject.addProperty("message", "Wishlist is empty.");
                }
            }
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}