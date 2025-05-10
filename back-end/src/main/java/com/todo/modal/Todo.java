package com.todo.modal;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.Transient;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.UUID;

@Document(collection = "todolist")
public class Todo {

    @Id
    private String Id;

    @Getter
    @Setter
    private String todoid;

    @Getter
    @Setter
    private Long uid;

    @Getter
    @Setter
    @Transient
    private String username;

    @Setter
    @Getter
    private String title; // Task title

    @Getter
    @Setter
    private String description; // Task description

    @Getter
    @Setter
    private boolean completed; // Status of the task

    @Getter
    @Setter
    private Date createdAt; // Timestamp of creation

    @Getter
    @Setter
    private Date updatedAt; // Timestamp of last update


    public Todo() {
    }


    @Override
    public String toString() {
        return "Todo{" +
                "Id='" + Id + '\'' +
                ", todoid=" + todoid +
                ", uid=" + uid +
                ", username='" + username + '\'' +
                ", title='" + title + '\'' +
                ", description='" + description + '\'' +
                ", completed=" + completed +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
