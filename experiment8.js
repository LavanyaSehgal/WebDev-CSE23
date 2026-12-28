db.students.insertMany([
  {name:"Aman",age:19},
  {name:"Riya",age:22},
  {name:"Rahul",age:21},
  {name:"Neha",age:18},
  {name:"Karan",age:24}
]);

db.students.find({age:{$gt:20}});

db.students.updateOne(
  {name:"Aman"},
  {$set:{age:20}}
);

db.students.deleteOne({name:"Neha"});