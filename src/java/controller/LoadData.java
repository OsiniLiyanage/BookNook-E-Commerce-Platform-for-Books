/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Author;
import hibernate.Book;
import hibernate.Genre;

import hibernate.HibernateUtil;
import hibernate.Language;
import hibernate.Publisher;

import hibernate.Status;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Dilhara
 */
@WebServlet(name = "LoadData", urlPatterns = {"/LoadData"})
public class LoadData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        Gson gson = new Gson();
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        //search-authors
        Criteria c1 = s.createCriteria(Author.class);
        List<Author> authorList = c1.list();

        //get-geners
        Criteria c2 = s.createCriteria(Genre.class);
        List<Genre> genreList = c2.list();
        

        //get-publisher
        Criteria c3 = s.createCriteria(Publisher.class);
        List<Publisher> publisherList = c3.list();
       

        //get-Language
        Criteria c4 = s.createCriteria(Language.class);
        List<Language> languageList = c4.list();
        

       

        //load-book-data
        Status status = (Status) s.get(Status.class, 2);
        Criteria c6 = s.createCriteria(Book.class);
        c6.addOrder(Order.desc("id"));
        c6.add(Restrictions.eq("status", status));
        responseObject.addProperty("allProductCount", c6.list().size());
        
        c6.setFirstResult(0);
        c6.setMaxResults(6);

        List<Book> bookList = c6.list();
        for (Book book : bookList) {
            book.setUser(null);
        }
        //load-product-data-end

        responseObject.add("authorList", gson.toJsonTree(authorList));
        responseObject.add("genreList", gson.toJsonTree(genreList));
        responseObject.add("publisherList", gson.toJsonTree(publisherList));
        responseObject.add("languageList", gson.toJsonTree(languageList));
        
        
        responseObject.add("bookList", gson.toJsonTree(bookList));
        responseObject.addProperty("status", true);
        System.out.println(gson.toJson(responseObject));

        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
        s.close();
    }

}
