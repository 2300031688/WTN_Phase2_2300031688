
package com.example.studentmanagment.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.studentmanagment.entity.Marks;
import com.example.studentmanagment.service.MarksService;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private MarksService marksService;

    @PostMapping
    public Marks saveMarks(@RequestBody Marks marks) {
        return marksService.saveMarks(marks);
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    @GetMapping("/{id}")
    public Marks getMarksById(@PathVariable Integer id) {
        return marksService.getMarksById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(@PathVariable Integer id) {
        marksService.deleteMarks(id);
        return "Marks deleted successfully";
    }
}
