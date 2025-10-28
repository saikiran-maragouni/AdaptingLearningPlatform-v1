-- Insert Programming Tutorials
INSERT INTO tutorials (title, description, programming_language, difficulty, estimated_duration, lesson_count, icon_color, created_at, updated_at) VALUES
('Java Fundamentals', 'Learn Java programming from basics to advanced concepts', 'Java', 'BEGINNER', 600, 12, '#f89820', NOW(), NOW()),
('Python Essentials', 'Master Python programming with hands-on examples', 'Python', 'BEGINNER', 480, 10, '#3776ab', NOW(), NOW()),
('JavaScript Mastery', 'Complete JavaScript course for web development', 'JavaScript', 'BEGINNER', 540, 11, '#f7df1e', NOW(), NOW()),
('C++ Programming', 'Learn C++ from fundamentals to advanced topics', 'C++', 'INTERMEDIATE', 720, 14, '#00599c', NOW(), NOW()),
('HTML & CSS Basics', 'Build beautiful websites with HTML and CSS', 'HTML/CSS', 'BEGINNER', 360, 8, '#e34f26', NOW(), NOW());

-- Insert Java Tutorial Lessons
INSERT INTO tutorial_lessons (title, content, code_example, lesson_order, estimated_duration, tutorial_id, created_at, updated_at) VALUES
('Introduction to Java', 'Java is a popular programming language used for building enterprise applications, web services, and Android apps.', 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}', 1, 45, 1, NOW(), NOW()),
('Variables and Data Types', 'Learn about different data types in Java: int, double, String, boolean, and how to declare variables.', 'int age = 25;\ndouble price = 99.99;\nString name = "John";\nboolean isActive = true;', 2, 50, 1, NOW(), NOW()),
('Control Structures', 'Master if-else statements, switch cases, and conditional logic in Java programming.', 'if (age >= 18) {\n    System.out.println("Adult");\n} else {\n    System.out.println("Minor");\n}', 3, 55, 1, NOW(), NOW()),
('Loops in Java', 'Understand for loops, while loops, and do-while loops for repetitive tasks.', 'for (int i = 0; i < 5; i++) {\n    System.out.println("Count: " + i);\n}', 4, 50, 1, NOW(), NOW()),
('Methods and Functions', 'Create reusable code blocks with methods, parameters, and return values.', 'public static int add(int a, int b) {\n    return a + b;\n}\n\nint result = add(5, 3);', 5, 60, 1, NOW(), NOW()),
('Arrays and Collections', 'Work with arrays and ArrayList to store multiple values efficiently.', 'int[] numbers = {1, 2, 3, 4, 5};\nArrayList<String> names = new ArrayList<>();\nnames.add("Alice");', 6, 55, 1, NOW(), NOW());

-- Insert Python Tutorial Lessons
INSERT INTO tutorial_lessons (title, content, code_example, lesson_order, estimated_duration, tutorial_id, created_at, updated_at) VALUES
('Python Basics', 'Python is a versatile programming language known for its simplicity and readability.', 'print("Hello, Python!")\nname = "Alice"\nage = 30\nprint(f"My name is {name} and I am {age} years old")', 1, 40, 2, NOW(), NOW()),
('Variables and Types', 'Learn about Python data types: strings, integers, floats, booleans, and lists.', 'name = "Bob"\nage = 25\nheight = 5.9\nis_student = True\nhobbies = ["reading", "coding", "gaming"]', 2, 45, 2, NOW(), NOW()),
('Conditional Statements', 'Use if, elif, and else statements to make decisions in your Python programs.', 'score = 85\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelse:\n    grade = "C"\nprint(f"Grade: {grade}")', 3, 50, 2, NOW(), NOW()),
('Loops and Iteration', 'Master for loops and while loops to repeat code efficiently.', 'for i in range(5):\n    print(f"Number: {i}")\n\nfruits = ["apple", "banana", "orange"]\nfor fruit in fruits:\n    print(fruit)', 4, 45, 2, NOW(), NOW()),
('Functions in Python', 'Create reusable functions with parameters and return values.', 'def greet(name, age):\n    return f"Hello {name}, you are {age} years old"\n\nmessage = greet("Alice", 25)\nprint(message)', 5, 50, 2, NOW(), NOW()),

-- Insert JavaScript Tutorial Lessons
INSERT INTO tutorial_lessons (title, content, code_example, lesson_order, estimated_duration, tutorial_id, created_at, updated_at) VALUES
('JavaScript Introduction', 'JavaScript is the programming language of the web, used for interactive websites and web applications.', 'console.log("Hello, JavaScript!");\nlet message = "Welcome to JS";\nalert(message);', 1, 40, 3, NOW(), NOW()),
('Variables and Scope', 'Learn about var, let, and const keywords, and understand variable scope in JavaScript.', 'let name = "John";\nconst age = 30;\nvar city = "New York";\n\nfunction showInfo() {\n    console.log(`${name} is ${age} years old`);\n}', 2, 45, 3, NOW(), NOW()),
('Functions and Arrow Functions', 'Master function declarations, expressions, and modern arrow function syntax.', 'function add(a, b) {\n    return a + b;\n}\n\nconst multiply = (a, b) => a * b;\n\nconsole.log(add(5, 3));\nconsole.log(multiply(4, 6));', 3, 50, 3, NOW(), NOW()),
('Arrays and Objects', 'Work with arrays and objects to store and manipulate complex data structures.', 'let fruits = ["apple", "banana", "orange"];\nlet person = {\n    name: "Alice",\n    age: 25,\n    city: "Boston"\n};\n\nconsole.log(person.name);', 4, 55, 3, NOW(), NOW()),
('DOM Manipulation', 'Learn to interact with HTML elements using JavaScript DOM methods.', 'document.getElementById("myButton").addEventListener("click", function() {\n    document.querySelector("h1").textContent = "Button Clicked!";\n});', 5, 60, 3, NOW(), NOW()),

-- Insert HTML/CSS Tutorial Lessons
INSERT INTO tutorial_lessons (title, content, code_example, lesson_order, estimated_duration, tutorial_id, created_at, updated_at) VALUES
('HTML Structure', 'Learn the basic structure of HTML documents and essential tags.', '<!DOCTYPE html>\n<html>\n<head>\n    <title>My First Page</title>\n</head>\n<body>\n    <h1>Welcome!</h1>\n    <p>This is my first webpage.</p>\n</body>\n</html>', 1, 40, 5, NOW(), NOW()),
('CSS Styling Basics', 'Add colors, fonts, and layouts to your HTML with CSS styling.', 'h1 {\n    color: #ff6b35;\n    font-family: Arial, sans-serif;\n    text-align: center;\n}\n\np {\n    font-size: 16px;\n    line-height: 1.6;\n    margin: 20px;\n}', 2, 45, 5, NOW(), NOW()),
('Flexbox Layout', 'Create responsive layouts using CSS Flexbox for modern web design.', '.container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 100vh;\n}\n\n.box {\n    flex: 1;\n    padding: 20px;\n    margin: 10px;\n}', 3, 50, 5, NOW(), NOW()),
('Responsive Design', 'Make your websites look great on all devices with responsive CSS techniques.', '@media (max-width: 768px) {\n    .container {\n        flex-direction: column;\n    }\n    \n    .box {\n        width: 100%;\n        margin: 5px 0;\n    }\n}', 4, 55, 5, NOW(), NOW());