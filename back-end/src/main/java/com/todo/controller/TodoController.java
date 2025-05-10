package com.todo.controller;

import com.todo.modal.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("todo/")
public class TodoController {


    @Autowired
    MongoTemplate mongo;

    @GetMapping("/get/info")
    public Todo getTodosInfo(@RequestParam long todoid){

        Criteria criteria = Criteria.where("todoid").is(todoid);
       Todo todo = mongo.findOne(Query.query(criteria), Todo.class);

        if (todo == null){
            return null;
        }

        return todo;

    }

    @GetMapping("getall")
    @ResponseBody
    public List<Todo> getAllTodos (){
        List<Todo> todoList = mongo.find(Query.query(Criteria.where("uid").is(1L)), Todo.class);
        if (!todoList.isEmpty()){
            return todoList;
        }else{
            return null;
        }
    }

    @PostMapping("/add/info")
    public String addTodos(@RequestParam String title,
                           @RequestParam String desc){

        Todo td = new Todo();
        UUID uniquqKey = UUID.randomUUID();

        td.setTodoid(uniquqKey);
        td.setUid(1L);
        td.setUsername("admin");
        td.setTitle(title);
        td.setDescription(desc);
        td.setCompleted(false);
        td.setCreatedAt(new Date());
        td.setUpdatedAt(new Date());

        mongo.save(td);
        return "Todo saved successfully with title of " + title;
    }

}
