#!/usr/bin/env node
// const fs =require("fs");
// const data =fs.readFileSync("./text2.txt","utf8")
// console.log(data)
// // Asynchronous read gives callback
// fs.readFile("./text2.txt","utf8",(err,data)=>{
//     if(err) throw err;
//     console.log("data: ",data)
// });
// fs.writeFile("./text.json",JSON.stringify([{
//     "id":1,
//     "name":"mohammad"
// },
// {
//     "id":2,
//     "name":"ali"
// },
// {
//     "id":3,
//     "name":"reza"
// }
// ]),"utf8",(err)=>{
//     if(err) throw err;
//     console.log("File written successfully");
// });
//delete file
// fs.unlink("./text.json",(err)=>{
//     if(err) throw err;
//     console.log("File deleted successfully");
// })


// console.log(Buffer.from("a")); // 97
// const rsteam=fs.createReadStream("./text2.txt","utf8")
// const wStream=fs.createWriteStream("./stream.txt","utf8")
// rsteam.on("data",(chunk)=>{
    
//     wStream.write("\n New chunk received: \n")
//     wStream.write(chunk)
// });
// const _ =require("lodash")
// console.log("hello")


 //process is the current folder
// argv is the arguement that process takes like index.js or add etc
// but if you want to make large apps use commender
import { program } from "commander";
import inquirer from "inquirer";
import fs from "fs"
import { json } from "stream/consumers";
let questions=[
{
type:"input",
name:"course title",
message:"course name?"
},
{
type:"number",
name:"price",
message:"course price?"
}
]
program
.name("courses manager")
.description("cli to make courses")
.version("1.0.0")
program
.command("add")
.alias("a")
.description("add a course")
// .argument("<title>","add course title")// is params
// .option("--price <price>","add price")//in commander <> means value is dynamic
.action(()=>{
inquirer
.prompt(questions)
.then((answer)=>{
    if(fs.existsSync("./courses.json")){
        fs.readFile("./courses.json","utf8",(err,data)=>{
            if(err){
                
                process.exit()
                }
            else{
          let courses=JSON.parse(data)
          courses.push(answer)
          fs.writeFile("./courses.json",JSON.stringify(courses),"utf8",()=>{
          console.log("courses done")
 })
        }

        })
        
    }
else{
    fs.writeFile("./courses.json",JSON.stringify([answer]),(err)=>{
    if(err) throw err
    else console.log("done")
})
}
})
})


program
.command("list")
.description("read file")
.action(()=>{
    fs.readFile("./courses.json","utf8",(err,data)=>{
        if(err) process.exit()
        else console.table(JSON.parse(data))
    })
})
program
.command("remove")
.description("read file")
.action(()=>{
    fs.unlink("./courses.json",(err)=>{
        if(err) process.exit()
        else console.log("deleted")
    })
})

program.parse()