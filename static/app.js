const API_URL = '/api/books';

// 获取并渲染图书列表
async function fetchBooks() {
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        renderBooks(books);
    } catch (error) {
        console.error('Error fetching books:', error);
    }
}

// 渲染图书表格
function renderBooks(books) {
    const tbody = document.getElementById('booksBody');
    tbody.innerHTML = '';

    books.forEach(book => {
        const tr = document.createElement('tr');
        
        const statusHtml = book.is_borrowed 
            ? '<span class="status-badge status-borrowed">已借出</span>'
            : '<span class="status-badge status-available">可借阅</span>';

        tr.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn || '-'}</td>
            <td>${statusHtml}</td>
            <td>
                <button class="btn btn-small" onclick="toggleStatus(${book.id}, ${book.is_borrowed})">
                    ${book.is_borrowed ? '归还' : '借阅'}
                </button>
                <button class="btn btn-danger btn-small" onclick="deleteBook(${book.id})">删除</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 添加图书
document.getElementById('addBookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const isbn = document.getElementById('isbn').value;

    const newBook = { title, author, isbn: isbn ? isbn : null };

    try {
        const response = await fetch(`${API_URL}/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newBook)
        });

        if (response.ok) {
            document.getElementById('addBookForm').reset();
            fetchBooks();
        } else {
            const err = await response.json();
            alert(`添加失败: ${err.detail}`);
        }
    } catch (error) {
        console.error('Error adding book:', error);
    }
});

// 删除图书
async function deleteBook(id) {
    if (!confirm('确定要删除这本书吗？')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            fetchBooks();
        }
    } catch (error) {
        console.error('Error deleting book:', error);
    }
}

// 借阅/归还切换
async function toggleStatus(id, currentStatus) {
    try {
        // 先获取现有书籍信息
        const response = await fetch(`${API_URL}/${id}`);
        const book = await response.json();

        // 切换状态
        const updateData = {
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            is_borrowed: !currentStatus
        };

        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });

        if (updateResponse.ok) {
            fetchBooks();
        }
    } catch (error) {
        console.error('Error updating status:', error);
    }
}

// 初始化加载
window.onload = fetchBooks;