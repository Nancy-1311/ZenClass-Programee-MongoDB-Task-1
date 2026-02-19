# Zen Class Programme Database – MongoDB

## Project Overview

This project demonstrates the design of a MongoDB database for managing the Zen Class Programme.
It includes collections for users, mentors, attendance, tasks, topics, company drives, and CodeKata problem tracking.

The project also implements MongoDB queries to retrieve specific information based on given requirements.

---

## Database Name

```
zen_class_db
```

---

## Collections Created

The database contains the following collections:

- **users** – Stores student information
- **codekata** – Stores number of problems solved by each user
- **attendance** – Stores attendance records
- **topics** – Stores topics taught in class
- **tasks** – Stores tasks assigned and submission status
- **company_drives** – Stores placement drive details
- **mentors** – Stores mentor details and their mentees

---

## Project Files

```
zen_class.js   → Contains database creation, sample data, and queries
README.md      → Project documentation
```

---

## Queries Implemented

The following MongoDB queries are implemented:

1. Find all topics taught in October 2020
2. Find all tasks assigned in October 2020
3. Find all company drives between 15 October 2020 and 31 October 2020
4. Find all company drives along with students who appeared
5. Find the number of problems solved by each user in CodeKata
6. Find mentors who have more than 15 mentees
7. Find the number of users who were absent and did not submit tasks between 15 October and 31 October 2020

---

## How to Run the Project

### Option 1: Using MongoDB Shell

Open terminal and run:

```
mongosh
```

Then execute:

```
load("zen_class.js")
```

---

### Option 2: Using MongoDB Compass

1. Open MongoDB Compass
2. Click on **Playground**
3. Paste the code from `zen_class.js`
4. Click **Run**

---

## Technologies Used

- MongoDB
- MongoDB Shell (mongosh)
- MongoDB Compass

---

## Author

Nancy

---

## Status

Project completed successfully.
