package com.prabhu.taskboard.dto;

import com.prabhu.taskboard.entity.Task.Priority;
import com.prabhu.taskboard.entity.Task.Status;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class TaskDto {

    @Getter @Setter
    public static class CreateRequest {
        @NotBlank(message = "Title is required")
        @Size(max = 200)
        private String title;
        private String description;
        private Status status;
        private Priority priority;
        private LocalDate dueDate;
        private String assignee;
    }

    @Getter @Setter
    public static class UpdateRequest {
        @Size(max = 200)
        private String title;
        private String description;
        private Status status;
        private Priority priority;
        private LocalDate dueDate;
        private String assignee;
    }

    @Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
    public static class Response {
        private Long id;
        private String title;
        private String description;
        private Status status;
        private Priority priority;
        private LocalDate dueDate;
        private String assignee;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
