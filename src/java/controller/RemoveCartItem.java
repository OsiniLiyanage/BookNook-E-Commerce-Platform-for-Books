/*
 * RemoveCartItem.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Cart;
import hibernate.HibernateUtil;
import hibernate.User;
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
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "RemoveCartItem", urlPatterns = {"/RemoveCartItem"})
public class RemoveCartItem extends HttpServlet {

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        HttpSession session = request.getSession();
        User user = (User) session.getAttribute("user");

        String bookIdStr = request.getParameter("bookId");
        if (bookIdStr == null) {
            responseObject.addProperty("message", "Book ID is required.");
        } else {
            int bookId = Integer.parseInt(bookIdStr);

            if (user != null) {
                // Logged-in user: Remove from DB
                SessionFactory sf = HibernateUtil.getSessionFactory();
                Session s = sf.openSession();
                s.beginTransaction();

                Criteria cartCriteria = s.createCriteria(Cart.class);
                cartCriteria.add(Restrictions.eq("user", user));
                cartCriteria.add(Restrictions.eq("book.id", bookId));
                Cart cart = (Cart) cartCriteria.uniqueResult();

                if (cart != null) {
                    s.delete(cart);
                    s.getTransaction().commit();
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "Item removed from cart.");
                } else {
                    responseObject.addProperty("message", "Item not found in cart.");
                }
                s.close();
            } else {
                // Guest: Remove from session cart
                @SuppressWarnings("unchecked")
                ArrayList<Cart> sessionCart = (ArrayList<Cart>) session.getAttribute("sessionCart");
                if (sessionCart != null) {
                    boolean removed = false;
                    Cart toRemove = null;
                    for (Cart cart : sessionCart) {
                        if (cart.getBook().getId() == bookId) {
                            toRemove = cart;
                            removed = true;
                            break;
                        }
                    }
                    if (removed) {
                        sessionCart.remove(toRemove);
                        session.setAttribute("sessionCart", sessionCart);
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Item removed from cart.");
                    } else {
                        responseObject.addProperty("message", "Item not found in cart.");
                    }
                } else {
                    responseObject.addProperty("message", "Your cart is empty.");
                }
            }
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}