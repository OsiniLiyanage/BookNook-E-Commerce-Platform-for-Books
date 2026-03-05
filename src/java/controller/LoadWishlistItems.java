/*
 * LoadWishlistItems.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import hibernate.Wishlist;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadWishlistItems", urlPatterns = {"/LoadWishlistItems"})
public class LoadWishlistItems extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        User user = (User) request.getSession().getAttribute("user");

        if (user != null) {
            // Logged-in user: Load from DB
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();

            Criteria criteria = s.createCriteria(Wishlist.class);
            criteria.add(Restrictions.eq("user", user));
            List<Wishlist> wishlistItems = criteria.list();

            if (wishlistItems.isEmpty()) {
                //System.out.println("..");
                responseObject.addProperty("message", "Your wishlist is empty.");
            } else {
                // Clean up circular references
                for (Wishlist w : wishlistItems) {
                    w.getBook().setUser(null);
                    w.setUser(null);
                }
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Wishlist items loaded successfully.");
                responseObject.add("wishlistItems", gson.toJsonTree(wishlistItems));
            }
            s.close();
        } else {
            // Guest: Load from session
            @SuppressWarnings("unchecked")
            ArrayList<Wishlist> sessionWishlist = (ArrayList<Wishlist>) request.getSession().getAttribute("sessionWishlist");

            if (sessionWishlist != null && !sessionWishlist.isEmpty()) {
                // Clean up
                for (Wishlist w : sessionWishlist) {
                    w.getBook().setUser(null);
                    w.setUser(null);
                }
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Wishlist items loaded from session.");
                responseObject.add("wishlistItems", gson.toJsonTree(sessionWishlist));
            } else {
                //System.out.println("..");
                responseObject.addProperty("message", "Your wishlist is empty.");
            }
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}