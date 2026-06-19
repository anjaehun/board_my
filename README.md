# 게시판 (Board CRUD)

Spring Boot 기반 게시판 기초 CRUD 프로젝트입니다.

## 기술 스택

- **Backend**: Java 17, Spring Boot, Spring Data JPA
- **Frontend**: HTML, CSS, JavaScript (fetch API)
- **DB**: H2 (인메모리)
- **Template**: Thymeleaf (상세/작성/수정 페이지)
- **Build**: Gradle

## 주요 기능

- 게시글 목록 조회 (AJAX)
- 게시글 작성 / 수정 / 삭제
- 검색 기능 (제목, 내용, 작성자)
- 페이징 (10개 단위)

## 프로젝트 구조

```
src/main/java/com/example/demo/
├── controller/
│   ├── BoardController.java       # 페이지 라우팅
│   └── BoardApiController.java    # REST API
├── service/
│   └── PostService.java
├── repository/
│   └── PostRepository.java
└── entity/
    └── Post.java

src/main/resources/
├── static/js/
│   ├── board.js                   # 목록 AJAX 처리
│   └── boardOldEx.js              # jQuery $.ajax 방식 참고용
└── templates/board/
    ├── list.html                  # 목록 페이지
    ├── detail.html                # 상세 페이지
    └── form.html                  # 작성/수정 폼
```

## API

| Method | URL | 설명 |
|--------|-----|------|
| GET | `/board` | 목록 페이지 |
| GET | `/board/{id}` | 상세 페이지 |
| GET | `/board/new` | 작성 페이지 |
| POST | `/board` | 게시글 등록 |
| GET | `/board/{id}/edit` | 수정 페이지 |
| POST | `/board/{id}/edit` | 게시글 수정 |
| POST | `/board/{id}/delete` | 게시글 삭제 |
| GET | `/api/board?page=0&keyword=` | 목록 JSON API |

## 실행 방법

```bash
./gradlew bootRun
```

접속: http://localhost:8080/board
