Microsoft Windows [Version 10.0.26200.9974]
(c) Microsoft Corporation. All rights reserved.

C:\Users\hp>mongosh
Current Mongosh Log ID: 6b03c510408ca6ca7faa9279
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.2
Using MongoDB:          9.0.8
Using Mongosh:          2.14.2
mongosh 2.14.3 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-23T09:57:13.484+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> use studentDB
switched to db studentDB
studentDB> db.createCollection("students")
{ ok: 1 }
studentDB> show collections
students
Students
studentDB> show dbs
EmployeeDB   40.00 KiB
admin        40.00 KiB
config      108.00 KiB
local        88.00 KiB
studentDB    16.00 KiB
studentDB> use studentDB
already on db studentDB
studentDB> db.students.insertMany([
|   {RollNo: 1, Name: "Rashi", Age: 19, Course: "B.Tech"},
|   {RollNo: 2, Name: "Aman", Age: 21, Course: "B.Tech"},
|   {RollNo: 3, Name: "Priya", Age: 22, Course: "B.Tech"},
|   {RollNo: 4, Name: "Rahul", Age: 20, Course: "B.Tech"},
|   {RollNo: 5, Name: "Sneha", Age: 23, Course: "B.Tech"}
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b03c64e408ca6ca7faa927a'),
    '1': ObjectId('6b03c64e408ca6ca7faa927b'),
    '2': ObjectId('6b03c64e408ca6ca7faa927c'),
    '3': ObjectId('6b03c64e408ca6ca7faa927d'),
    '4': ObjectId('6b03c64e408ca6ca7faa927e')
  }
}
studentDB> db.students.find({Age: {$gt: 20}})
[
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927b'),
    RollNo: 2,
    Name: 'Aman',
    Age: 21,
    Course: 'B.Tech'
  },
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927c'),
    RollNo: 3,
    Name: 'Priya',
    Age: 22,
    Course: 'B.Tech'
  },
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927e'),
    RollNo: 5,
    Name: 'Sneha',
    Age: 23,
    Course: 'B.Tech'
  }
]
studentDB> db.students.updateOne(
|   {Name: "Rashi"},
|   {$set: {Age: 20}}
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentDB> db.students.deleteOne({Name: "Rahul"})
{ acknowledged: true, deletedCount: 1 }
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927a'),
    RollNo: 1,
    Name: 'Rashi',
    Age: 20,
    Course: 'B.Tech'
  },
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927b'),
    RollNo: 2,
    Name: 'Aman',
    Age: 21,
    Course: 'B.Tech'
  },
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927c'),
    RollNo: 3,
    Name: 'Priya',
    Age: 22,
    Course: 'B.Tech'
  },
  {
    _id: ObjectId('6b03c64e408ca6ca7faa927e'),
    RollNo: 5,
    Name: 'Sneha',
    Age: 23,
    Course: 'B.Tech'
  }
]
studentDB>










