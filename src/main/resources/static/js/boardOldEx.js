// =====================================================
// jQuery $.ajax() 방식 예시 (참고용 - 실행 안됨)
// 실제 사용 시 jQuery 라이브러리 필요:
// <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
// =====================================================

// // 게시글 목록 조회
// function loadPosts(page, keyword) {
//     $.ajax({
//         url: '/api/board',
//         method: 'get',
//         dataType: 'json',
//         data: {
//             page: page,
//             keyword: keyword
//         },
//         success: function (data, status, xhr) {
//             renderTable(data);
//             renderInfo(data);
//             renderPagination(data);
//         },
//         error: function (xhr, status, error) {
//             console.error('오류 발생:', error);
//         }
//     });
// }

// // 검색
// function search() {
//     var keyword = $('#searchInput').val().trim();
//     loadPosts(0, keyword);
// }

// // 초기화
// function reset() {
//     $('#searchInput').val('');
//     loadPosts(0, '');
// }

// // 테이블 렌더링
// function renderTable(data) {
//     var tbody = $('#postList');
//     tbody.empty();

//     if (data.content.length === 0) {
//         tbody.append('<tr><td colspan="4" class="empty">등록된 게시글이 없습니다.</td></tr>');
//         return;
//     }

//     $.each(data.content, function (index, post) {
//         var row = '<tr>' +
//             '<td class="num">' + post.id + '</td>' +
//             '<td><a href="/board/' + post.id + '">' + post.title + '</a></td>' +
//             '<td>' + (post.author || '') + '</td>' +
//             '<td class="date">' + formatDate(post.createdAt) + '</td>' +
//             '</tr>';
//         tbody.append(row);
//     });
// }

// // 날짜 포맷
// function formatDate(isoString) {
//     if (!isoString) return '';
//     var d = new Date(isoString);
//     function pad(n) { return String(n).padStart(2, '0'); }
//     return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate())
//          + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
// }

// // DOM 준비 후 실행
// $(document).ready(function () {
//     $('#searchInput').on('keydown', function (e) {
//         if (e.key === 'Enter') search();
//     });

//     loadPosts(0, '');
// });
