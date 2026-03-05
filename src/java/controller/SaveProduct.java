package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.*;
import hibernate.HibernateUtil;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@MultipartConfig
@WebServlet(name = "SaveProduct", urlPatterns = {"/SaveProduct"})
public class SaveProduct extends HttpServlet {

    private static final int PENDING_STATUS_ID = 1;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // Get parameters
        String title = request.getParameter("title");
        String authorName = request.getParameter("author");
        String description = request.getParameter("description");
        String genreId = request.getParameter("genreId");
        String publisherId = request.getParameter("publisherId");
        String priceStr = request.getParameter("price");
        String qtyStr = request.getParameter("qty");
        String pagesStr = request.getParameter("pages");
        String languageId = request.getParameter("languageId");

        Part part1 = request.getPart("image1");
        Part part2 = request.getPart("image2");

        // Response object
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        // Validation 
        if (request.getSession().getAttribute("user") == null) {
            responseObject.addProperty("message", "Please sign in!");
        } else if (title == null || title.trim().isEmpty()) {
            responseObject.addProperty("message", "Book title cannot be empty!");
        } else if (authorName == null || authorName.trim().isEmpty()) {
            responseObject.addProperty("message", "Author name cannot be empty!");
        } else if (description == null || description.trim().isEmpty()) {
            responseObject.addProperty("message", "Description cannot be empty!");
        } else if (!Util.isInteger(genreId) || Integer.parseInt(genreId) <= 0) {
            responseObject.addProperty("message", "Please select a valid genre!");
        } else if (!Util.isInteger(publisherId) || Integer.parseInt(publisherId) <= 0) {
            responseObject.addProperty("message", "Please select a valid publisher!");
        } else if (!Util.isInteger(languageId) || Integer.parseInt(languageId) <= 0) {
            responseObject.addProperty("message", "Please select a valid language!");
        } else if (!Util.isDouble(priceStr) || Double.parseDouble(priceStr) <= 0) {
            responseObject.addProperty("message", "Price must be greater than 0!");
        } else if (!Util.isInteger(qtyStr) || Integer.parseInt(qtyStr) <= 0) {
            responseObject.addProperty("message", "Quantity must be greater than 0!");
        } else if (!Util.isInteger(pagesStr) || Integer.parseInt(pagesStr) <= 0) {
            responseObject.addProperty("message", "Number of pages must be valid!");
        } else if (part1 == null || part1.getSubmittedFileName() == null) {
            responseObject.addProperty("message", "Book image1 is required!");
        } else if (part2 == null || part2.getSubmittedFileName() == null) {
            responseObject.addProperty("message", "Book image2 is required!");
        } else {

            // Fetch Genre
            Genre genre = (Genre) s.get(Genre.class, Integer.valueOf(genreId));
            if (genre == null) {
                responseObject.addProperty("message", "Invalid genre selected!");
            } else {

                // Fetch Publisher
                Publisher publisher = (Publisher) s.get(Publisher.class, Integer.valueOf(publisherId));
                if (publisher == null) {
                    responseObject.addProperty("message", "Invalid publisher selected!");
                } else {

                    // Fetch Language
                    Language language = (Language) s.get(Language.class, Integer.valueOf(languageId));
                    if (language == null) {
                        responseObject.addProperty("message", "Invalid language selected!");
                    } else {

                        // Find or Create Author
                        Criteria authorCriteria = s.createCriteria(Author.class);
                        authorCriteria.add(Restrictions.ilike("name", authorName.trim())); // Case-insensitive
                        Author author = (Author) authorCriteria.uniqueResult();

                        if (author == null) {
                            author = new Author();
                            author.setName(authorName.trim()); // Save with proper case
                            s.save(author);
                            s.flush();
                        }

//                        // Case-insensitive search for author
//                        Criteria authorCriteria = s.createCriteria(Author.class);
//                        authorCriteria.add(Restrictions.eq("name", authorName.trim().toLowerCase()));
//                        Author author = (Author) authorCriteria.uniqueResult();
//
//                        if (author == null) {
//                            // Create new author
//                            author = new Author();
//                            author.setName(authorName.trim()); // Save original case
//                            s.save(author);
//                            s.flush(); // Ensure ID is assigned
//                        }

                        // Fetch Status
                        Status status = (Status) s.get(Status.class, PENDING_STATUS_ID);
                        if (status == null) {
                            responseObject.addProperty("message", "System status error!");
                        } else {

                            // Get current user from session
                            User sessionUser = (User) request.getSession().getAttribute("user");
                            Criteria userCriteria = s.createCriteria(User.class);
                            userCriteria.add(Restrictions.eq("email", sessionUser.getEmail()));
                            User dbUser = (User) userCriteria.uniqueResult();

                            if (dbUser == null) {
                                responseObject.addProperty("message", "User not found in system!");
                            } else {

                                // All validations passed — create Book
                                Book book = new Book();
                                book.setTitle(title.trim());
                                book.setAuthor(author);
                                book.setDescription(description.trim());
                                book.setGenre(genre);
                                book.setPublisher(publisher);
                                book.setLanguage(language);
                                book.setPrice(Double.parseDouble(priceStr));
                                book.setQty(Integer.parseInt(qtyStr));
                                book.setNum_pages(Integer.parseInt(pagesStr));
                                book.setStatus(status);
                                book.setUser(dbUser);
                                book.setRegistration_date(new Date());

                                // Save book
                                s.beginTransaction();
                                int bookId = (int) s.save(book);
                                s.getTransaction().commit();

                                // Image upload
                                String appPath = getServletContext().getRealPath("");
                                String imagePath = appPath.replace("build" + File.separator + "web", "web" + File.separator + "book-images");
                                File bookDir = new File(imagePath, String.valueOf(bookId));
                                bookDir.mkdirs();

                                File file1 = new File(bookDir, "image1.png");
                                Files.copy(part1.getInputStream(), file1.toPath(), StandardCopyOption.REPLACE_EXISTING);

                                File file2 = new File(bookDir, "image2.png");
                                Files.copy(part2.getInputStream(), file2.toPath(), StandardCopyOption.REPLACE_EXISTING);

                                // Success
                                responseObject.addProperty("status", true);
                                responseObject.addProperty("message", "Book saved successfully!");
                                responseObject.addProperty("bookId", bookId);
                            }
                        }
                    }
                }
            }
        }

        // Close session
        if (s.isOpen()) {
            s.close();
        }

        // Send response
        response.setContentType("application/json");
        response.getWriter().write(new Gson().toJson(responseObject));
    }
}
