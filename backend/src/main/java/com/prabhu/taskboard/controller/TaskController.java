package com.prabhu.taskboard.controller;

import com.prabhu.taskboard.dto.ApiResponse;
import com.prabhu.taskboard.dto.TaskDto.*;
import com.prabhu.taskboard.entity.Task.Status;
import com.prabhu.taskboard.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
@RequiredArgsConstructor
@Tag(name = "Tasks", description = "Kanban task management")
public class TaskController {

    private final TaskService service;

    @GetMapping
    @Operation(summary = "Get all tasks, optionally filtered by status")
    public ResponseEntity<ApiResponse<List<Response>>> getAll(
            @RequestParam(required = false) Status status) {
        List<Response> tasks = status != null ? service.findByStatus(status) : service.findAll();
        return ResponseEntity.ok(ApiResponse.success(tasks));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a task by ID")
    public ResponseEntity<ApiResponse<Response>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(service.findById(id)));
    }

    @PostMapping
    @Operation(summary = "Create a new task")
    public ResponseEntity<ApiResponse<Response>> create(@Valid @RequestBody CreateRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Task created", service.create(req)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing task")
    public ResponseEntity<ApiResponse<Response>> update(
            @PathVariable Long id, @Valid @RequestBody UpdateRequest req) {
        return ResponseEntity.ok(ApiResponse.success("Task updated", service.update(id, req)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Move a task to a different column")
    public ResponseEntity<ApiResponse<Response>> updateStatus(
            @PathVariable Long id, @RequestParam Status status) {
        UpdateRequest req = new UpdateRequest();
        req.setStatus(status);
        return ResponseEntity.ok(ApiResponse.success("Status updated", service.update(id, req)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a task")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Task deleted", null));
    }
}
