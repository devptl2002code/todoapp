package com.todo.controller;

import com.mongodb.client.result.DeleteResult;
import com.mongodb.client.result.UpdateResult;
import com.mongodb.internal.bulk.UpdateRequest;
import com.todo.modal.Todo;
import com.todo.utils.NanoIdUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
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
    public String addTodos(@RequestParam(value = "title") String title,
                           @RequestParam(value = "description", required = false) String desc){

        Todo td = new Todo();
        td.setTodoid(NanoIdUtils.randomNanoId(8));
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

    @PostMapping("/edit/info")
    @ResponseBody
    public long editTodo(@RequestParam String title,
                           @RequestParam String description,
                           @RequestParam String todoid,
                           @RequestParam boolean iscompleted){

        Criteria criteria = Criteria.where("todoid").is(todoid);
        Todo td = mongo.findOne(Query.query(criteria), Todo.class);
        if (td == null){
            return 0;
        }

        Update update = new Update();
        update.set("title", title);
        update.set("description", description);
        update.set("completed", iscompleted);
        update.set("updatedAt", new Date());

        UpdateResult ur = mongo.updateFirst(Query.query(criteria),update, Todo.class);
        return ur.getModifiedCount();
    }

    @GetMapping("/delete/info")
    @ResponseBody
    public long deleteInfo(@RequestParam String todoid){
        Criteria criteria= Criteria.where("todoid").is(todoid);
        DeleteResult dr = mongo.remove(Query.query(criteria), Todo.class);
        return dr.getDeletedCount();
    }

}
