/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Book;
import hibernate.HibernateUtil;
import hibernate.OrderItems;
import hibernate.Orders;
import hibernate.OrderStatus;
import hibernate.User;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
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
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Dilhara
 */
@WebServlet(name = "LoadOrders", urlPatterns = {"/LoadOrders"})
public class LoadOrders extends HttpServlet {

    private static final SimpleDateFormat sdf = new SimpleDateFormat("MMM d, yyyy");

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        Gson gson = new Gson();
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Get current user from session
            HttpSession session = request.getSession();
            User user = (User) session.getAttribute("user");
            if (user == null) {
                responseObject.addProperty("message", "Session expired. Please log in again.");
            } else {
                // Fetch all orders for this user
                Criteria orderCriteria = s.createCriteria(Orders.class);
                orderCriteria.add(Restrictions.eq("user", user));
                orderCriteria.addOrder(Order.desc("id"));
                List<Orders> orderList = orderCriteria.list();

                List<JsonObject> orderDataList = new ArrayList<>();

                for (Orders order : orderList) {
                    // Get all items in this order
                    Criteria itemCriteria = s.createCriteria(OrderItems.class);
                    itemCriteria.add(Restrictions.eq("orders", order));
                    List<OrderItems> items = itemCriteria.list();

                    if (items.isEmpty()) continue;

                    // Build book titles and calculate total
                    StringBuilder bookTitles = new StringBuilder();
                    int totalQty = 0;
                    double totalPrice = 0.0;

                    for (int i = 0; i < items.size(); i++) {
                        OrderItems item = items.get(i);
                        Book book = item.getBook();
                        if (book != null) {
                            bookTitles.append(book.getTitle());
                            if (i < items.size() - 1) {
                                bookTitles.append("<br>");
                            }
                            totalQty += item.getQty();
                            totalPrice += book.getPrice() * item.getQty();
                        }
                    }

                    // Use status from first item
                    OrderStatus orderStatus = items.get(0).getOrderStatus();
                    String statusValue = orderStatus.getValue();

                    // Create JSON object for this order
                    JsonObject orderData = new JsonObject();
                    orderData.addProperty("orderId", order.getId());
                    orderData.addProperty("bookTitles", bookTitles.toString());
                    orderData.addProperty("totalQty", totalQty);
                    orderData.addProperty("orderDate", sdf.format(order.getCreatedAt()));
                    orderData.addProperty("status", statusValue);
                    orderData.addProperty("total", totalPrice);

                    orderDataList.add(orderData);
                }

                // Add to response
                responseObject.add("orderList", gson.toJsonTree(orderDataList));
                responseObject.addProperty("status", true);
            }
        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load order history.");
        } finally {
            s.close();
        }

        // Send response
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}