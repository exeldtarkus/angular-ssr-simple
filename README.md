# Aplikasi Login Angular dengan Server-Side Rendering (SSR)

Proyek ini adalah contoh cara membuat halaman login di Angular yang terintegrasi dengan Server-Side Rendering (SSR). Alur utamanya adalah ketika pengguna mengklik tombol login, permintaan akan ditangani terlebih dahulu oleh server Express.js (di dalam `server.ts`) sebelum diteruskan ke backend (jika ada).

## Langkah-langkah Instalasi dan Penggunaan

### 1. Instalasi Awal

Pastikan Anda memiliki Node.js (versi 18 atau lebih baru) dan Angular CLI terinstal di mesin Anda.

```bash
# Instal Angular CLI secara global jika belum punya
npm install -g @angular/cli

# Clone repositori ini (jika berlaku) atau buat proyek baru
ng new nama-proyek-anda --standalone
cd nama-proyek-anda

# Tambahkan Angular SSR
ng add @angular/ssr
```

### 2. Buat Komponen Login

Gunakan Angular CLI untuk membuat komponen login baru.

```bash
ng generate component login --standalone
```

Ini akan membuat komponen `Login` yang mandiri (standalone).

#### Kode Komponen Login

**`src/app/login/login.component.html`**
```html
<div class="login-container">
  <h2>Login</h2>
  <form (ngSubmit)="login()" #loginForm="ngForm">
    <div class="form-group">
      <label for="username">Username</label>
      <input type="text" id="username" name="username" [(ngModel)]="credentials.username" required>
    </div>
    <div class="form-group">
      <label for="password">Password</label>
      <input type="password" id="password" name="password" [(ngModel)]="credentials.password" required>
    </div>
    <button type="submit" [disabled]="!loginForm.form.valid">Login</button>
  </form>
  <div *ngIf="message" class="message">
    {{ message }}
  </div>
</div>
```

**`src/app/login/login.component.ts`**
```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
})
export class Login {
  credentials = { username: '', password: '' };
  message = '';

  constructor(private http: HttpClient) {}

  login(): void {
    this.message = 'Mencoba untuk login...';
    // Kirim request ke endpoint API di server SSR
    this.http.post('/api/login', this.credentials).subscribe({
      next: (response: any) => {
        this.message = response.message;
      },
      error: (err) => {
        this.message = 'Login gagal! Silakan coba lagi.';
      },
    });
  }
}
```

### 3. Konfigurasi Routing

Tambahkan rute untuk komponen login di `src/app/app.routes.ts`.

```typescript
import { Routes } from '@angular/router';
import { Login } from './login/login.component';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: '',  redirectTo: '/login', pathMatch: 'full'}
];
```

### 4. Integrasi dengan Server-Side Rendering (SSR)

Modifikasi file `src/server.ts` untuk menangani permintaan login dari sisi server.

```typescript
// src/server.ts

// ... (kode impor lainnya)
import express from 'express';

// ...

const app = express();

// Middleware untuk membaca body JSON dari request
app.use(express.json());

// Tangani permintaan POST ke /api/login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  console.log(`[SSR Server] Menerima permintaan login untuk user: ${username}`);

  // Simulasi validasi
  if (username === 'user' && password === 'password') {
    res.status(200).json({ message: `Login berhasil di server untuk ${username}!` });
  } else {
    res.status(401).json({ message: 'Username atau password salah.' });
  }
});

// ... (sisa kode server.ts)
```

### 5. Menjalankan Aplikasi

#### Mode Development
Untuk pengembangan, gunakan `ng serve`. Perintah ini akan menjalankan server pengembangan yang sudah mendukung SSR dan *hot-reload*.

```bash
ng serve
```
Buka browser dan akses `http://localhost:4200`.

#### Mode Produksi
Untuk mensimulasikan lingkungan produksi, Anda harus membangun aplikasi terlebih dahulu.

```bash
# 1. Build aplikasi untuk client dan server
npm run build

# 2. Jalankan server Node.js dari hasil build
npm run serve:ssr:test-anggular-ssr
```
Buka browser dan akses `http://localhost:4000`.

