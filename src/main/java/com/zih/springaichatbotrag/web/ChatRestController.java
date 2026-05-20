package com.zih.springaichatbotrag.web;

import com.zih.springaichatbotrag.services.ChatAiService;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/chat")
public class ChatRestController {

    private ChatAiService chatAiService;

    public ChatRestController(ChatAiService chatAiService) {
        super();
        this.chatAiService = chatAiService;
    }

    @GetMapping("/ask")
    public String ask(String question) {
        return chatAiService.ragChat(question);
    }
}
