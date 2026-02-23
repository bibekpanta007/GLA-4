/*
* @Author: Bibek Panta
* @StudentID: 476892
* @Date: 2026/02/19
* @Description: optional
*/
// Tip: enable word-wrap to better visualize this document. (Alt+Z by default)

// This is your data JSON. It contains student information ("name", "grade", "likes: animal/fruit/colour"). ALL of this information must be displayed on your webpage.
const dataJson = [{"name":"Siobhan Keesling","grade":6,"likes":{"animal":"Dogs","fruit":"Pears","color":"Red"}},{"name":"Stevie Fonte","grade":1,"likes":{"animal":"Cats","fruit":"Apples","color":"Red"}},{"name":"Janita Ricca","grade":10,"likes":{"animal":"Rabbits","fruit":"Mangos","color":"Red"}},{"name":"Yadira Geno","grade":10,"likes":{"animal":"Dogs","fruit":"Bananas","color":"Red"}},{"name":"Scotty Penland","grade":1,"likes":{"animal":"Horses","fruit":"Apples","color":"Blue"}},{"name":"Latricia Glassford","grade":6,"likes":{"animal":"Horses","fruit":"Pears","color":"Blue"}},{"name":"Merrilee Bettencourt","grade":4,"likes":{"animal":"Rabbits","fruit":"Pears","color":"Blue"}},{"name":"Leigha Ezzell","grade":8,"likes":{"animal":"Dogs","fruit":"Bananas","color":"Blue"}},{"name":"Rosana Embry","grade":12,"likes":{"animal":"Cats","fruit":"Mangos","color":"Green"}},{"name":"Carmine Altschuler","grade":2,"likes":{"animal":"Cats","fruit":"Apples","color":"Green"}},{"name":"Holli Mogensen","grade":3,"likes":{"animal":"Horses","fruit":"Orange","color":"Green"}},{"name":"Reynalda Isreal","grade":7,"likes":{"animal":"Dogs","fruit":"Pears","color":"Green"}},{"name":"Nathanael Berends","grade":12,"likes":{"animal":"Cats","fruit":"Mangos","color":"Green"}},{"name":"Angelyn Kapoor","grade":8,"likes":{"animal":"Dogs","fruit":"Bananas","color":"Teal"}},{"name":"Laverne Charrier","grade":3,"likes":{"animal":"Rabbits","fruit":"Orange","color":"Teal"}},{"name":"Lizzie Cran","grade":10,"likes":{"animal":"Horses","fruit":"Mangos","color":"Teal"}},{"name":"Latonya Burroughs","grade":4,"likes":{"animal":"Dogs","fruit":"Orange","color":"Pink"}},{"name":"Hugh Whiteford","grade":8,"likes":{"animal":"Rabbits","fruit":"Bananas","color":"Pink"}},{"name":"Stephaine Osei","grade":4,"likes":{"animal":"Horses","fruit":"Orange","color":"Pink"}},{"name":"Nery Poyer","grade":3,"likes":{"animal":"Dogs","fruit":"Apples","color":"Pink"}}]

/********************* Write your code below this line *********************/

$(document).ready(function(){

    // Copy of data for reset
    let students = JSON.parse(JSON.stringify(dataJson));
    let originalData = JSON.parse(JSON.stringify(dataJson));

    // Title
    $("body").append("<h1>Student List</h1>");

    // Reset button
    let resetBtn = $("<button>Reset</button>");
    $("body").append(resetBtn);

    // Container for students
    $("body").append("<div id='studentContainer'></div>");

    // Form title
    $("body").append("<h2>Add New Student</h2>");

    // Form
    let form = $("<form id='studentForm'></form>");
    form.append("Name: <input type='text' id='name' required><br><br>");
    form.append("Grade: <input type='number' id='grade' required><br><br>");
    form.append("Animal: <input type='text' id='animal' required><br><br>");
    form.append("Fruit: <input type='text' id='fruit' required><br><br>");
    form.append("Colour: <input type='text' id='color' required><br><br>");
    form.append("<button type='submit'>Add Student</button>");
    $("body").append(form);

    // Function to display all students
    function displayStudents(){
        $("#studentContainer").empty();

        $.each(students, function(index, student){
            let card = $("<div></div>");

            card.css({
                border:"1px solid black",
                padding:"10px",
                margin:"10px",
                borderRadius:"5px",
                backgroundColor:"#fff"
            });

            // Name
            card.append("<p>Name: " + student.name + "</p>");

            // Grade bold
            card.append("<p>Grade: <b>" + student.grade + "</b></p>");

            // Animal underline
            card.append("<p>Animal: <u>" + student.likes.animal + "</u></p>");

            // Fruit
            card.append("<p>Fruit: " + student.likes.fruit + "</p>");

            // Colour styled
            let colorText = $("<span>" + student.likes.color + "</span>");
            colorText.css("color", student.likes.color);
            card.append($("<p>Colour: </p>").append(colorText));

            // Delete button
            let deleteBtn = $("<button>Delete</button>");
            deleteBtn.click(function(){
                students.splice(index,1);
                card.slideUp(500, function(){
                    displayStudents();
                });
            });
            card.append(deleteBtn);

            // Fade button (animation)
            let fadeBtn = $("<button>Fade</button>");
            fadeBtn.click(function(){
                card.fadeToggle();
            });
            card.append(fadeBtn);

            // Add card to container
            $("#studentContainer").append(card);
        });
    }

    // Add new student from form
    form.submit(function(e){
        e.preventDefault();

        let newStudent = {
            name: $("#name").val(),
            grade: $("#grade").val(),
            likes: {
                animal: $("#animal").val(),
                fruit: $("#fruit").val(),
                color: $("#color").val()
            }
        };

        students.push(newStudent);
        displayStudents();
        form[0].reset();
    });

    // Reset button
    resetBtn.click(function(){
        students = JSON.parse(JSON.stringify(originalData));
        displayStudents();
    });

    // Initial display
    displayStudents();

});

// GLA 4: 
// Use the methods we learned in class to dynamically create and display HTML elements.
// You may use the starter HTML code, but do not create HTML elements manually.

// 1. Using jQuery and loops, create a webpage that displays the students' information on the screen.
    // 1a) The grade number must be bolded.
    // 1b) The animals they like must be underlined.
    // 1c) The colour they like must have a style matching that colour. Either the background color or text colour should match it. Only apply this style to the text of their color. Ex.: "Red" should be written in red.
    // The information must be organized and it should be easy to identify where each student's information begins and ends. You may add extra information to each student if you want.
    // You can create tables, paragraphs, student cards...your choice!

// 2. Add one of these two functionalities:
    // 2.a) An element, when clicked, deletes the corresponding student from the page (one for each student).
    // 2.b) An element, when clicked, changes the corresponding student's text style, making it look faded or adding a strikethrough effect to it AND then back to normal when clicked again (one for each student).

// 3. Add a form that allows the user to enter a new student into the system.
    // The form must contain: "name", "grade", "likes: an animal, a fruit, and a colour"

// 4. Add a "reset" button to reset the display, effectively reverting any changes that we make to the page.

// 5. Add any kind of animation to your webpage, using jQuery.
