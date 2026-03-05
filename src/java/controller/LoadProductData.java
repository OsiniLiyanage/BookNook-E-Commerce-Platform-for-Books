/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Author;
import hibernate.Genre;
import hibernate.HibernateUtil;
import hibernate.Language;
import hibernate.Publisher;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

/**
 *
 * @author acer
 */
@WebServlet(name = "LoadProductData", urlPatterns = {"/LoadProductData"})
public class LoadProductData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        Criteria c1 = s.createCriteria(Language.class);
        List<Language> languageList = c1.list();

        Criteria c2 = s.createCriteria(Publisher.class);
        List<Publisher> publisherList = c2.list();

        Criteria c3 = s.createCriteria(Genre.class);
        List<Genre> genreList = c3.list();

       

//        for (Language language : languageList) {
//            System.out.println(language.getName());
//        }
        Gson gson = new Gson();

        responseObject.add("languageList", gson.toJsonTree(languageList));
        responseObject.add("publisherList", gson.toJsonTree(publisherList));
        responseObject.add("genreList", gson.toJsonTree(genreList));
       

        responseObject.addProperty("status", true);

        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);

        s.close();

    }

}
