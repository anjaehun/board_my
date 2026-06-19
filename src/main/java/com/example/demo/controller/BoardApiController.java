package com.example.demo.controller;

import com.example.demo.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/board")
@RequiredArgsConstructor
public class BoardApiController {

    private final PostService postService;

    @GetMapping
    public Page<?> list(@RequestParam(defaultValue = "0") int page,
                        @RequestParam(defaultValue = "") String keyword) {
        return postService.findAll(page, keyword);
    }
}
