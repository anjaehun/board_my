let currentPage = 0;
let currentKeyword = '';

function formatDate(isoString) {
    if (!isoString) return '';
    const d = new Date(isoString);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function escHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

async function loadPosts(page, keyword) {
    currentPage = page;
    currentKeyword = keyword;

    const params = new URLSearchParams({ page, keyword });
    const res = await fetch(`/api/board?${params}`);
    const data = await res.json();

    renderTable(data);
    renderInfo(data);
    renderPagination(data);

    document.getElementById('searchInput').value = keyword;
    document.getElementById('resetBtn').style.display = keyword ? 'inline-block' : 'none';
}

function renderTable(data) {
    const tbody = document.getElementById('postList');
    if (data.content.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="empty">${currentKeyword ? '검색 결과가 없습니다.' : '등록된 게시글이 없습니다.'}</td></tr>`;
        return;
    }
    tbody.innerHTML = data.content.map(post => `
        <tr>
            <td class="num">${post.id}</td>
            <td><a href="/board/${post.id}">${escHtml(post.title)}</a></td>
            <td>${escHtml(post.author ?? '')}</td>
            <td class="date">${formatDate(post.createdAt)}</td>
        </tr>
    `).join('');
}

function renderInfo(data) {
    const el = document.getElementById('resultInfo');
    if (data.totalElements === 0) { el.textContent = ''; return; }
    el.innerHTML = `총 <strong>${data.totalElements}</strong>건 (${data.number + 1} / ${data.totalPages} 페이지)`;
}

function renderPagination(data) {
    const el = document.getElementById('pagination');
    if (data.totalPages <= 1) { el.innerHTML = ''; return; }

    const startPage = Math.max(0, currentPage - 4);
    const endPage = Math.min(data.totalPages - 1, startPage + 9);
    let html = '';

    html += `<button ${data.first ? 'disabled' : ''} onclick="loadPosts(${currentPage - 1}, currentKeyword)">&laquo;</button>`;

    for (let i = startPage; i <= endPage; i++) {
        html += `<button class="${i === currentPage ? 'active' : ''}" onclick="loadPosts(${i}, currentKeyword)">${i + 1}</button>`;
    }

    html += `<button ${data.last ? 'disabled' : ''} onclick="loadPosts(${currentPage + 1}, currentKeyword)">&raquo;</button>`;
    el.innerHTML = html;
}

function search() {
    const keyword = document.getElementById('searchInput').value.trim();
    loadPosts(0, keyword);
}

function reset() {
    document.getElementById('searchInput').value = '';
    loadPosts(0, '');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput').addEventListener('keydown', e => {
        if (e.key === 'Enter') search();
    });

    loadPosts(0, '');
});
