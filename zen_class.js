// ========================================
// ZEN CLASS PROGRAMME DATABASE
// ========================================

// Create / Use Database
db = db.getSiblingDB("zen_class_db")

// ========================================
// USERS COLLECTION
// ========================================
db.users.insertMany([
{
  user_id: 1,
  name: "Nancy",
  email: "nancy@gmail.com",
  mentor_id: 101
},
{
  user_id: 2,
  name: "Rahul",
  email: "rahul@gmail.com",
  mentor_id: 101
},
{
  user_id: 3,
  name: "Amit",
  email: "amit@gmail.com",
  mentor_id: 101
},
{
  user_id: 4,
  name: "Priya",
  email: "priya@gmail.com",
  mentor_id: 102
}
])


// ========================================
// CODEKATA COLLECTION
// ========================================
db.codekata.insertMany([
{ user_id: 1, problems_solved: 50 },
{ user_id: 2, problems_solved: 120 },
{ user_id: 3, problems_solved: 80 },
{ user_id: 4, problems_solved: 30 }
])


// ========================================
// ATTENDANCE COLLECTION
// ========================================
db.attendance.insertMany([
{ user_id: 1, date: new Date("2020-10-16"), status: "present" },
{ user_id: 2, date: new Date("2020-10-17"), status: "absent" },
{ user_id: 3, date: new Date("2020-10-18"), status: "absent" },
{ user_id: 4, date: new Date("2020-10-20"), status: "absent" }
])


// ========================================
// TOPICS COLLECTION
// ========================================
db.topics.insertMany([
{
  topic_id: 1,
  topic: "MongoDB",
  date: new Date("2020-10-10")
},
{
  topic_id: 2,
  topic: "ReactJS",
  date: new Date("2020-10-20")
},
{
  topic_id: 3,
  topic: "NodeJS",
  date: new Date("2020-11-05")
}
])


// ========================================
// TASKS COLLECTION
// ========================================
db.tasks.insertMany([
{
  task_id: 1,
  topic_id: 1,
  task: "MongoDB Task",
  date: new Date("2020-10-12"),
  submitted: true,
  user_id: 1
},
{
  task_id: 2,
  topic_id: 2,
  task: "React Task",
  date: new Date("2020-10-22"),
  submitted: false,
  user_id: 2
},
{
  task_id: 3,
  topic_id: 2,
  task: "React Task",
  date: new Date("2020-10-22"),
  submitted: false,
  user_id: 3
},
{
  task_id: 4,
  topic_id: 2,
  task: "React Task",
  date: new Date("2020-10-22"),
  submitted: true,
  user_id: 4
}
])


// ========================================
// COMPANY DRIVES COLLECTION
// ========================================
db.company_drives.insertMany([
{
  drive_id: 1,
  company: "Google",
  date: new Date("2020-10-20"),
  students_appeared: [1,2]
},
{
  drive_id: 2,
  company: "Amazon",
  date: new Date("2020-10-30"),
  students_appeared: [2,3]
},
{
  drive_id: 3,
  company: "Microsoft",
  date: new Date("2020-11-10"),
  students_appeared: [1,4]
}
])


// ========================================
// MENTORS COLLECTION
// ========================================
db.mentors.insertMany([
{
  mentor_id: 101,
  mentor_name: "John",
  mentees: [
    1,2,3,4,5,6,7,8,
    9,10,11,12,13,14,15,16
  ]
},
{
  mentor_id: 102,
  mentor_name: "David",
  mentees: [4]
}
])

// ========================================
// QUERIES
// ========================================


// ========================================
// 1. Find all topics taught in October 2020
// ========================================
db.topics.find({
date: {
$gte: new Date("2020-10-01"),
$lte: new Date("2020-10-31")
}
})


// ========================================
// Find all tasks in October 2020
// ========================================
db.tasks.find({
date: {
$gte: new Date("2020-10-01"),
$lte: new Date("2020-10-31")
}
})


// ========================================
// 2. Find company drives between 15 Oct and 31 Oct
// ========================================
db.company_drives.find({
date: {
$gte: new Date("2020-10-15"),
$lte: new Date("2020-10-31")
}
})


// ========================================
// 3. Find company drives and students appeared
// ========================================
db.company_drives.aggregate([
{
$lookup: {
from: "users",
localField: "students_appeared",
foreignField: "user_id",
as: "students"
}
}
])

// ========================================
// 4. Find number of problems solved by users
// ========================================
db.codekata.find(
{},
{
_id: 0,
user_id: 1,
problems_solved: 1
}
)

// ========================================
// 5. Find mentors with mentee count > 15
// ========================================
db.mentors.aggregate([

{
$project: {
mentor_name: 1,
mentee_count: { $size: "$mentees" }
}
},

{
$match: {
mentee_count: { $gt: 15 }
}
}

])


// ========================================
// 6. Find users absent and task not submitted
// between 15 Oct and 31 Oct
// ========================================
db.attendance.aggregate([

{
$match: {
status: "absent",
date: {
$gte: new Date("2020-10-15"),
$lte: new Date("2020-10-31")
}
}
},

{
$lookup: {
from: "tasks",
localField: "user_id",
foreignField: "user_id",
as: "task_info"
}
},

{
$unwind: "$task_info"
},

{
$match: {
"task_info.submitted": false
}
},

{
$count: "absent_and_not_submitted"
}

])
