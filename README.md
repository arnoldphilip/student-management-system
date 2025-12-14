# Student Information Management System

A simple Student Information Management System built with Java JDBC and MySQL.

## Features

- Add new students
- View all students
- View student by registration number
- Update student information
- Delete students
- Input validation
- Error handling

## Prerequisites

- Java 11 or higher
- MySQL (XAMPP recommended)
- MySQL Connector/J (JDBC driver)

## Setup Instructions

1. **Database Setup**
   - Start XAMPP and ensure MySQL service is running
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Create a new database named `student_db`
   - Import the `database/schema.sql` file to create the required table

2. **Application Setup**
   - Download MySQL Connector/J (mysql-connector-java-8.0.33.jar)
   - Place the JAR file in the `lib` directory
   - Run `build.bat` to compile and run the application

## Project Structure

```
.
├── src/                    # Java source files
│   └── com/
│       └── student/
│           ├── model/      # Data model classes
│           ├── util/       # Utility classes
│           ├── repository/ # Database access classes
│           ├── service/    # Business logic classes
│           └── *.java      # Main application class
├── lib/                    # External libraries
│   └── mysql-connector-java-8.0.33.jar
├── bin/                    # Compiled classes
├── database/              # Database files
│   └── schema.sql         # Database schema
├── build.bat              # Build and run script
└── README.md              # This file
```

## Usage

1. **Adding a Student**
   - Select option 1 from the menu
   - Enter the required information
   - Press Enter to save

2. **Viewing Students**
   - Select option 2 to view all students
   - Select option 3 to view a specific student by registration number

3. **Updating a Student**
   - Select option 4
   - Enter the registration number
   - Update the required fields
   - Press Enter to save changes

4. **Deleting a Student**
   - Select option 5
   - Enter the registration number
   - Confirm deletion

## Error Handling

- Input validation is performed for all fields
- Database errors are properly handled and reported
- User-friendly error messages are displayed

## Security

- Prepared statements are used to prevent SQL injection
- Input validation is performed on all user inputs
- Proper error handling and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 