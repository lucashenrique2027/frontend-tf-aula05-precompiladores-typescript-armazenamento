const app = document.getElementById('app');

function renderLogin() {
    if (!app) return;
    app.innerHTML = `
        <h2>Login</h2>
        <form id="login-form">
            <input type="text" id="username" placeholder="Usuário" required />
            <input type="password" id="password" placeholder="Senha" required />
            <button type="submit">Entrar</button>
        </form>
        <div id="login-error" style="color:red;"></div>
    `;

    const form = document.getElementById('login-form') as HTMLFormElement;
    form.onsubmit = async (e) => {
        e.preventDefault();
        const username = (document.getElementById('username') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;

        // Exemplo de chamada de login (ajuste a URL conforme sua API)
        try {
            const res = await fetch('http://localhost:8080/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }) // ou { email: username, password }
            });
            if (!res.ok) throw new Error('Login inválido');
            const data = await res.json();
            localStorage.setItem('jwt', data.token);
            renderUserList();
        } catch (err) {
            (document.getElementById('login-error') as HTMLElement).innerText = 'Usuário ou senha inválidos!';            const app = document.getElementById('app');
            
            function renderLogin() {
                if (!app) return;
                app.innerHTML = `
                    <h2>Login</h2>
                    <form id="login-form">
                        <input type="text" id="username" placeholder="Usuário" required />
                        <input type="password" id="password" placeholder="Senha" required />
                        <button type="submit">Entrar</button>
                    </form>
                    <div id="login-error" style="color:red;"></div>
                `;
            
                const form = document.getElementById('login-form') as HTMLFormElement;
                form.onsubmit = async (e) => {
                    e.preventDefault();
                    const username = (document.getElementById('username') as HTMLInputElement).value;
                    const password = (document.getElementById('password') as HTMLInputElement).value;
            
                    try {
                        const res = await fetch('http://localhost:8080/api/login', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ username, password }) // ajuste para { email, password } se necessário
                        });
                        if (!res.ok) throw new Error('Login inválido');
                        const data = await res.json();
                        localStorage.setItem('jwt', data.token);
                        renderUserList();
                    } catch (err) {
                        (document.getElementById('login-error') as HTMLElement).innerText = 'Usuário ou senha inválidos!';
                    }
                };
            }
            
            async function renderUserList(offset = 0, limit = 10) {
                if (!app) return;
                const token = localStorage.getItem('jwt');
                if (!token) {
                    renderLogin();
                    return;
                }
            
                try {
                    const res = await fetch(`http://localhost:8080/api/users?offset=${offset}&limit=${limit}`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const users = await res.json();
            
                    let html = `
                        <h2>Usuários</h2>
                        <ul>
                            ${users.map((user: any) => `<li>${user.name} (${user.email})</li>`).join('')}
                        </ul>
                        <div style="margin-top:16px;">
                            <button id="prev" ${offset === 0 ? 'disabled' : ''}>Anterior</button>
                            <button id="next">Próximo</button>
                            <button id="logout">Sair</button>
                        </div>
                        <h3>Upload de Imagem</h3>
                        <form id="upload-form">
                            <input type="file" id="image-input" accept="image/*" required />
                            <button type="submit">Enviar</button>
                        </form>
                        <div id="upload-result" style="color:green;"></div>
                    `;
                    app.innerHTML = html;
            
                    document.getElementById('prev')?.addEventListener('click', () => renderUserList(Math.max(0, offset - limit), limit));
                    document.getElementById('next')?.addEventListener('click', () => renderUserList(offset + limit, limit));
                    document.getElementById('logout')?.addEventListener('click', () => {
                        localStorage.removeItem('jwt');
                        renderLogin();
                    });
            
                    const uploadForm = document.getElementById('upload-form') as HTMLFormElement;
                    uploadForm.onsubmit = async (e) => {
                        e.preventDefault();
                        const input = document.getElementById('image-input') as HTMLInputElement;
                        if (input.files && input.files[0]) {
                            const result = await uploadImage(input.files[0]);
                            (document.getElementById('upload-result') as HTMLElement).innerText = result.message || 'Upload realizado!';
                        }
                    };
                } catch (err) {
                    app.innerHTML = '<p>Erro ao carregar usuários.</p>';
                }
            }
            
            async function uploadImage(file: File) {
                const token = localStorage.getItem('jwt');
                const formData = new FormData();
                formData.append('image', file);
            
                const res = await fetch('http://localhost:8080/api/users/image', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    body: formData
                });
                return await res.json();
            }
            
            // Inicialização
            if (localStorage.getItem('jwt')) {
                renderUserList();
            } else {
                renderLogin();
            }            const app = document.getElementById('app');
            
            function renderLogin() {
                if (!app) return;
                app.innerHTML = `
                    <h2>Login</h2>
                    <form id="login-form">
                        <input type="text" id="username" placeholder="Usuário" required />
                        <input type="password" id="password" placeholder="Senha" required />
                        <button type="submit">Entrar</button>
                    </form>
                    <div id="login-error" style="color:red;"></div>
                `;
            
                const form = document.getElementById('login-form') as HTMLFormElement;
                form.onsubmit = async (e) => {
                    e.preventDefault();
                    const username = (document.getElementById('username') as HTMLInputElement).value;
                    const password = (document.getElementById('password') as HTMLInputElement).value;
            
                    try {
                        const res = await fetch('http://localhost:8080/api/login', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ username, password }) // ajuste para { email, password } se necessário
                        });
                        if (!res.ok) throw new Error('Login inválido');
                        const data = await res.json();
                        localStorage.setItem('jwt', data.token);
                        renderUserList();
                    } catch (err) {
                        (document.getElementById('login-error') as HTMLElement).innerText = 'Usuário ou senha inválidos!';
                    }
                };
            }
            
            async function renderUserList(offset = 0, limit = 10) {
                if (!app) return;
                const token = localStorage.getItem('jwt');
                if (!token) {
                    renderLogin();
                    return;
                }
            
                try {
                    const res = await fetch(`http://localhost:8080/api/users?offset=${offset}&limit=${limit}`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const users = await res.json();
            
                    let html = `
                        <h2>Usuários</h2>
                        <ul>
                            ${users.map((user: any) => `<li>${user.name} (${user.email})</li>`).join('')}
                        </ul>
                        <div style="margin-top:16px;">
                            <button id="prev" ${offset === 0 ? 'disabled' : ''}>Anterior</button>
                            <button id="next">Próximo</button>
                            <button id="logout">Sair</button>
                        </div>
                        <h3>Upload de Imagem</h3>
                        <form id="upload-form">
                            <input type="file" id="image-input" accept="image/*" required />
                            <button type="submit">Enviar</button>
                        </form>
                        <div id="upload-result" style="color:green;"></div>
                    `;
                    app.innerHTML = html;
            
                    document.getElementById('prev')?.addEventListener('click', () => renderUserList(Math.max(0, offset - limit), limit));
                    document.getElementById('next')?.addEventListener('click', () => renderUserList(offset + limit, limit));
                    document.getElementById('logout')?.addEventListener('click', () => {
                        localStorage.removeItem('jwt');
                        renderLogin();
                    });
            
                    const uploadForm = document.getElementById('upload-form') as HTMLFormElement;
                    uploadForm.onsubmit = async (e) => {
                        e.preventDefault();
                        const input = document.getElementById('image-input') as HTMLInputElement;
                        if (input.files && input.files[0]) {
                            const result = await uploadImage(input.files[0]);
                            (document.getElementById('upload-result') as HTMLElement).innerText = result.message || 'Upload realizado!';
                        }
                    };
                } catch (err) {
                    app.innerHTML = '<p>Erro ao carregar usuários.</p>';
                }
            }
            
            async function uploadImage(file: File) {
                const token = localStorage.getItem('jwt');
                const formData = new FormData();
                formData.append('image', file);
            
                const res = await fetch('http://localhost:8080/api/users/image', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    body: formData
                });
                return await res.json();
            }
            
            // Inicialização
            if (localStorage.getItem('jwt')) {
                renderUserList();
            } else {
                renderLogin();
            }
        }
    };
}

async function renderUserList(offset = 0, limit = 10) {
    if (!app) return;
    const token = localStorage.getItem('jwt');
    if (!token) {
        renderLogin();
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/api/users?offset=${offset}&limit=${limit}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const users = await res.json();

        let html = `<h2>Usuários</h2><ul>`;
        for (const user of users) {
            html += `<li>${user.name} (${user.email})</li>`;
        }
        html += `</ul>
            <button id="prev" ${offset === 0 ? 'disabled' : ''}>Anterior</button>
            <button id="next">Próximo</button>
            <button id="logout">Sair</button>
        `;
        app.innerHTML = html;

        document.getElementById('prev')?.addEventListener('click', () => renderUserList(Math.max(0, offset - limit), limit));
        document.getElementById('next')?.addEventListener('click', () => renderUserList(offset + limit, limit));
        document.getElementById('logout')?.addEventListener('click', () => {
            localStorage.removeItem('jwt');
            renderLogin();
        });
    } catch (err) {
        app.innerHTML = '<p>Erro ao carregar usuários.</p>';
    }
}

async function uploadImage(file: File) {
    const token = localStorage.getItem('jwt');
    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch('http://localhost:8080/api/users/image', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });
    return await res.json();
}

// Inicialização
if (localStorage.getItem('jwt')) {
    renderUserList();
} else {
    renderLogin();
}