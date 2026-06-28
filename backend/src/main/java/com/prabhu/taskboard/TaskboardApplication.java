package com.prabhu.taskboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class TaskboardApplication {
    public static void main(String[] args) {
        SpringApplication.run(TaskboardApplication.class, args);
    }
}
