package com.prabhu.taskboard.service;

import com.prabhu.taskboard.dto.TaskDto.*;
import com.prabhu.taskboard.entity.Task;
import com.prabhu.taskboard.entity.Task.*;
import com.prabhu.taskboard.exception.ResourceNotFoundException;
import com.prabhu.taskboard.repository.TaskRepository;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("TaskService")
class TaskServiceTest {

    @Mock private TaskRepository repo;
    @InjectMocks private TaskService service;

    private Task sample() {
        return Task.builder().id(1L).title("Write tests").status(Status.TODO)
                .priority(Priority.HIGH).dueDate(LocalDate.now().plusDays(7)).build();
    }

    @Test @DisplayName("findAll returns mapped responses")
    void findAll_returnsList() {
        given(repo.findAllByOrderByCreatedAtDesc()).willReturn(List.of(sample()));
        assertThat(service.findAll()).hasSize(1).first().extracting(Response::getTitle).isEqualTo("Write tests");
    }

    @Test @DisplayName("create persists task with defaults")
    void create_savesWithDefaults() {
        CreateRequest req = new CreateRequest();
        req.setTitle("New task");
        given(repo.save(any())).willAnswer(inv -> { Task t = inv.getArgument(0); t.setId(2L); return t; });
        Response r = service.create(req);
        assertThat(r.getTitle()).isEqualTo("New task");
        assertThat(r.getStatus()).isEqualTo(Status.TODO);
        assertThat(r.getPriority()).isEqualTo(Priority.MEDIUM);
    }

    @Test @DisplayName("update patches only provided fields")
    void update_partialPatch() {
        given(repo.findById(1L)).willReturn(Optional.of(sample()));
        given(repo.save(any())).willAnswer(inv -> inv.getArgument(0));
        UpdateRequest req = new UpdateRequest();
        req.setStatus(Status.IN_PROGRESS);
        Response r = service.update(1L, req);
        assertThat(r.getStatus()).isEqualTo(Status.IN_PROGRESS);
        assertThat(r.getTitle()).isEqualTo("Write tests");
    }

    @Test @DisplayName("findById throws when not found")
    void findById_throws() {
        given(repo.findById(99L)).willReturn(Optional.empty());
        assertThatThrownBy(() -> service.findById(99L)).isInstanceOf(ResourceNotFoundException.class);
    }

    @Test @DisplayName("delete throws when id missing")
    void delete_throwsWhenMissing() {
        given(repo.existsById(99L)).willReturn(false);
        assertThatThrownBy(() -> service.delete(99L)).isInstanceOf(ResourceNotFoundException.class);
        then(repo).should(never()).deleteById(any());
    }
}
