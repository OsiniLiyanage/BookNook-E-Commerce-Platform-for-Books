/*
 * UpdateCartItem.java
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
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

@WebServlet(name = "UpdateCartItem", urlPatterns = {"/UpdateCartItem"})
public class UpdateCartItem extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        HttpSession session = request.getSession();
        User user = (User) session.getAttribute("user");

        String bookIdStr = request.getParameter("bookId");
        String qtyStr = request.getParameter("qty");

        if (bookIdStr == null || qtyStr == null) {
            responseObject.addProperty("message", "Invalid request parameters.");
        } else {
            int bookId = Integer.parseInt(bookIdStr);
            int newQty = Integer.parseInt(qtyStr);

            if (newQty < 1) {
                responseObject.addProperty("message", "Quantity must be at least 1.");
            } else {
                if (user != null) {
                    // Logged-in user: Update DB cart
                    SessionFactory sf = HibernateUtil.getSessionFactory();
                    Session s = sf.openSession();
                    s.beginTransaction();

                    Criteria cartCriteria = s.createCriteria(Cart.class);
                    cartCriteria.add(Restrictions.eq("user", user));
                    cartCriteria.add(Restrictions.eq("book.id", bookId));
                    Cart cart = (Cart) cartCriteria.uniqueResult();

                    if (cart != null) {
                        cart.setQty(newQty);
                        s.update(cart);
                        s.getTransaction().commit();
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Cart updated.");
                    } else {
                        responseObject.addProperty("message", "Item not found in cart.");
                    }
                    s.close();
                } else {
                    // Guest: Update session cart
                    @SuppressWarnings("unchecked")
                    ArrayList<Cart> sessionCart = (ArrayList<Cart>) session.getAttribute("sessionCart");
                    if (sessionCart != null) {
                        boolean found = false;
                        for (Cart cart : sessionCart) {
                            if (cart.getBook().getId() == bookId) {
                                cart.setQty(newQty);
                                found = true;
                                break;
                            }
                        }
                        if (found) {
                            session.setAttribute("sessionCart", sessionCart);
                            responseObject.addProperty("status", true);
                            responseObject.addProperty("message", "Cart updated.");
                        } else {
                            responseObject.addProperty("message", "Item not found in cart.");
                        }
                    } else {
                        responseObject.addProperty("message", "Your cart is empty.");
                    }
                }
            }
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}