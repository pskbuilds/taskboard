package com.prabhu.taskboard.service;

import com.prabhu.taskboard.dto.TaskDto.*;
import com.prabhu.taskboard.entity.Task;
import com.prabhu.taskboard.entity.Task.Status;
import com.prabhu.taskboard.exception.ResourceNotFoundException;
import com.prabhu.taskboard.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TaskService {

    private final TaskRepository repo;

    public List<Response> findAll() {
        return repo.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    }

    public List<Response> findByStatus(Status status) {
        return repo.findByStatusOrderByCreatedAtDesc(status).stream().map(this::toResponse).toList();
    }

    public Response findById(Long id) {
        return toResponse(getOrThrow(id));
    }

    @Transactional
    public Response create(CreateRequest req) {
        Task task = Task.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .status(req.getStatus() != null ? req.getStatus() : Status.TODO)
                .priority(req.getPriority() != null ? req.getPriority() : Task.Priority.MEDIUM)
                .dueDate(req.getDueDate())
                .assignee(req.getAssignee())
                .build();
        return toResponse(repo.save(task));
    }

    @Transactional
    public Response update(Long id, UpdateRequest req) {
        Task task = getOrThrow(id);
        if (req.getTitle()       != null) task.setTitle(req.getTitle());
        if (req.getDescription() != null) task.setDescription(req.getDescription());
        if (req.getStatus()      != null) task.setStatus(req.getStatus());
        if (req.getPriority()    != null) task.setPriority(req.getPriority());
        if (req.getDueDate()     != null) task.setDueDate(req.getDueDate());
        if (req.getAssignee()    != null) task.setAssignee(req.getAssignee());
        return toResponse(repo.save(task));
    }

    @Transactional
    public void delete(Long id) {
        if (!repo.existsById(id)) throw new ResourceNotFoundException("Task not found: " + id);
        repo.deleteById(id);
    }

    private Task getOrThrow(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Task not found: " + id));
    }

    private Response toResponse(Task t) {
        return Response.builder()
                .id(t.getId()).title(t.getTitle()).description(t.getDescription())
                .status(t.getStatus()).priority(t.getPriority())
                .dueDate(t.getDueDate()).assignee(t.getAssignee())
                .createdAt(t.getCreatedAt()).updatedAt(t.getUpdatedAt())
                .build();
    }
}
