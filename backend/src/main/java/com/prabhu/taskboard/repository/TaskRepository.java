package com.prabhu.taskboard.repository;

import com.prabhu.taskboard.entity.Task;
import com.prabhu.taskboard.entity.Task.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatusOrderByCreatedAtDesc(Status status);
    List<Task> findAllByOrderByCreatedAtDesc();
}
