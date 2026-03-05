package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.City;
import hibernate.Genre;
import hibernate.HibernateUtil;
import hibernate.Language;
import hibernate.Publisher;
import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AdminSaveProductDetails", urlPatterns = {"/AdminSaveProductDetails"})
public class AdminSaveProductDetails extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            // Parse JSON input
            JsonObject requestJson = gson.fromJson(request.getReader(), JsonObject.class);
            String entityType = requestJson.get("entityType").getAsString();
            String name = requestJson.get("name").getAsString();

            // Validate input
            if (entityType == null || entityType.isEmpty()) {
                responseObject.addProperty("message", "Entity type is missing.");
                response.setContentType("application/json");
                response.getWriter().write(gson.toJson(responseObject));
                return;
            }

            switch (entityType) {
                case "Genre":
                    saveGenre(s, name, responseObject);
                    break;
                case "Language":
                    saveLanguage(s, name, responseObject);
                    break;
                case "Publisher":
                    savePublisher(s, name, responseObject);
                    break;
                case "City":
                    saveCity(s, name, responseObject);
                    break;
                default:
                    responseObject.addProperty("message", "Invalid entity type.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "An error occurred while processing the request.");
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }

    private void saveGenre(Session s, String name, JsonObject responseObject) {
        Criteria criteria = s.createCriteria(Genre.class);
        criteria.add(Restrictions.eq("name", name));
        if (!criteria.list().isEmpty()) {
            responseObject.addProperty("message", "This genre already exists.");
        } else {
            Genre genre = new Genre();
            genre.setName(name);
            s.beginTransaction();
            s.save(genre);
            s.getTransaction().commit();
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Genre registered successfully.");
        }
    }

    private void saveLanguage(Session s, String name, JsonObject responseObject) {
        Criteria criteria = s.createCriteria(Language.class);
        criteria.add(Restrictions.eq("name", name));
        if (!criteria.list().isEmpty()) {
            responseObject.addProperty("message", "This language already exists.");
        } else {
            Language language = new Language();
            language.setName(name);
            s.beginTransaction();
            s.save(language);
            s.getTransaction().commit();
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Language registered successfully.");
        }
    }

    private void savePublisher(Session s, String name, JsonObject responseObject) {
        Criteria criteria = s.createCriteria(Publisher.class);
        criteria.add(Restrictions.eq("name", name));
        if (!criteria.list().isEmpty()) {
            responseObject.addProperty("message", "This publisher already exists.");
        } else {
            Publisher publisher = new Publisher();
            publisher.setName(name);
            s.beginTransaction();
            s.save(publisher);
            s.getTransaction().commit();
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Publisher registered successfully.");
        }
    }

    private void saveCity(Session s, String name, JsonObject responseObject) {
        Criteria criteria = s.createCriteria(City.class);
        criteria.add(Restrictions.eq("name", name));
        if (!criteria.list().isEmpty()) {
            responseObject.addProperty("message", "This city already exists.");
        } else {
            City city = new City();
            city.setName(name);
            s.beginTransaction();
            s.save(city);
            s.getTransaction().commit();
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "City registered successfully.");
        }
    }
}
