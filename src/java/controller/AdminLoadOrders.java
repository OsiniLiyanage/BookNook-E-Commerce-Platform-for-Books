/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Address;
import hibernate.Book;
import hibernate.OrderItems;
import hibernate.Orders;
import hibernate.User;
import hibernate.HibernateUtil;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Date;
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

/**
 *
 * @author acer
 */
@WebServlet(name = "AdminLoadOrders", urlPatterns = {"/AdminLoadOrders"})
public class AdminLoadOrders extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Fetch all orders
            Criteria ordersCriteria = s.createCriteria(Orders.class);
            List<Orders> ordersList = ordersCriteria.list();

            // Prepare response data
            Gson gson = new Gson();
            List<OrderReportData> reportData = prepareOrderReportData(s, ordersList);

            // Build JSON response
            responseObject.add("orderList", gson.toJsonTree(reportData));
            responseObject.addProperty("totalOrders", reportData.size());
            responseObject.addProperty("status", true);

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Failed to load order history.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }

    private List<OrderReportData> prepareOrderReportData(Session s, List<Orders> ordersList) {
        List<OrderReportData> reportData = new ArrayList<>();

        for (Orders order : ordersList) {
            User user = order.getUser();
            //Address address = order.getAddress();
            Date createdAt = order.getCreatedAt();

            // Calculate total amount for the order
            double totalAmount = calculateTotalAmount(s, order.getId());

            // Add to report
            reportData.add(new OrderReportData(
                    order.getId(),
                    createdAt,
                    user.getEmail(),
                    totalAmount
            ));
        }

        return reportData;
    }

    private double calculateTotalAmount(Session s, int orderId) {
        Criteria itemsCriteria = s.createCriteria(OrderItems.class);
        itemsCriteria.add(Restrictions.eq("orders.id", orderId));
        List<OrderItems> orderItems = itemsCriteria.list();

        double total = 0;
        for (OrderItems item : orderItems) {
            Book book = item.getBook();
            int qty = item.getQty();
            total += book.getPrice() * qty;
        }

        return total;
    }

    // Helper class for JSON response
    private static class OrderReportData {
        int orderId;
        String orderDate;
        String buyerEmail;
        double totalAmount;

        public OrderReportData(int orderId, Date createdAt, String buyerEmail, double totalAmount) {
            this.orderId = orderId;
            this.orderDate = createdAt != null ? createdAt.toString() : "";
            this.buyerEmail = buyerEmail;
            this.totalAmount = totalAmount;
        }
    }
}