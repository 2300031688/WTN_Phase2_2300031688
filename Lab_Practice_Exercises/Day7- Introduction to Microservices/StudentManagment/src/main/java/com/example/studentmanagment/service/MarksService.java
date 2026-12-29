
package com.example.studentmanagment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.studentmanagment.entity.Marks;
import com.example.studentmanagment.repository.MarksRepository;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    public Marks saveMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(Integer id) {
        return marksRepository.findById(id)
            .orElseThrow(() ->
                new RuntimeException("Marks record not found: " + id));
    }

    public void deleteMarks(Integer id) {
        Marks marks = getMarksById(id);
        marksRepository.delete(marks);
    }
}
