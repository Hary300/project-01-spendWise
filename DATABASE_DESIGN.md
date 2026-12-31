# SpendWise — Database Design

## 1. Overview

Dokumen ini berisi rancangan database untuk aplikasi SpendWise.

SpendWise adalah aplikasi pengelolaan anggaran bulanan yang membantu pengguna:

- Mengalokasikan anggaran bulanan ke berbagai kategori pengeluaran.
- Menentukan alokasi untuk tabungan.
- Memantau total pengeluaran setiap kategori.
- Mengetahui sisa anggaran yang tersedia.

Database menggunakan PostgreSQL.

## 2. Database Structure

Backend SpendWise menggunakan **5 tabel**:

1. `users`
2. `monthly_budgets`
3. `categories`
4. `budget_allocations`
5. `spending`

Pengeluaran disimpan sebagai catatan individual pada tabel `spending`. Total pengeluaran kategori dihitung dari penjumlahan catatan yang terkait dengan alokasinya. Backend tidak menggunakan kolom `total_spent` pada `budget_allocations`.

SQL pada dokumen ini merupakan definisi referensi yang mengikuti kolom dan relasi yang digunakan backend. Perubahan skema database yang sudah ada perlu diterapkan sebagai migrasi; menjalankan `CREATE TABLE` saja tidak memperbarui tabel yang sudah dibuat.

---

## 3. Table Design

### 3.1 `users`

Menyimpan informasi akun pengguna. Username dan email wajib diisi dan unik, sementara password disimpan dalam bentuk hash, bukan sebagai password asli.

| Column          | Data Type                | Description                                            |
| --------------- | ------------------------ | ------------------------------------------------------ |
| `id`            | INTEGER                  | Primary Key; dibuat otomatis sebagai IDENTITY         |
| `username`      | VARCHAR(20)              | Username pengguna; wajib diisi dan unik                |
| `email`         | VARCHAR(255)             | Email pengguna; wajib diisi dan unik                   |
| `password_hash` | VARCHAR(255)             | Hash password; wajib diisi                             |
| `currency`      | VARCHAR(3)               | Mata uang tampilan; default `IDR`                      |
| `created_at`    | TIMESTAMP WITH TIME ZONE | Waktu akun dibuat; default waktu saat ini              |

**Aturan:**

- `id` merupakan Primary Key dan nilainya dibuat otomatis oleh database sebagai IDENTITY.
- `username` wajib diisi dan harus unik.
- `email` wajib diisi dan harus unik.
- `password_hash` wajib diisi.
- `currency` digunakan backend untuk preferensi mata uang pengguna. Registrasi tidak mengirim nilai ini, sehingga database harus menyediakan default `IDR`.
- Backend mendukung `IDR`, `USD`, `EUR`, `JPY`, `MYR`, dan `SGD`.
- `created_at` secara default menggunakan waktu saat ini.
- Password asli tidak boleh disimpan.
- Password menggunakan Argon2id untuk hashing.

**Query PostgreSQL:**

```sql
CREATE TABLE users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'IDR'
        CHECK (currency IN ('IDR', 'USD', 'EUR', 'JPY', 'MYR', 'SGD')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

**Pembahasan query:**

- `CREATE TABLE users` membuat tabel baru bernama `users`.
- `id INTEGER` menetapkan `id` sebagai bilangan bulat.
- `GENERATED ALWAYS AS IDENTITY` membuat database menghasilkan nilai `id` secara otomatis saat baris baru ditambahkan.
- `PRIMARY KEY` menetapkan `id` sebagai pengenal unik setiap baris; nilainya tidak boleh duplikat atau `NULL`.
- `username VARCHAR(20)` menyimpan username dengan panjang maksimum 20 karakter.
- `email VARCHAR(255)` menyimpan teks dengan panjang maksimum 255 karakter.
- `NOT NULL` mewajibkan kolom memiliki nilai, sedangkan `UNIQUE` mencegah username atau alamat email yang sama digunakan oleh lebih dari satu akun.
- `password_hash VARCHAR(255)` menyimpan hash password, bukan password asli. Backend membuat hash menggunakan Argon2id.
- `currency` menyimpan kode mata uang tiga huruf. Default `IDR` diperlukan karena backend tidak menyertakan nilai mata uang saat membuat akun.
- `created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` menyimpan waktu akun dibuat dan mengisi waktu saat ini jika nilainya tidak diberikan.

### 3.2 `monthly_budgets`

Menyimpan anggaran setiap pengguna untuk setiap bulan.

| Column         | Data Type                | Description                                          |
| -------------- | ------------------------ | ---------------------------------------------------- |
| `id`           | INTEGER                  | Primary Key; dibuat otomatis sebagai IDENTITY       |
| `user_id`      | INTEGER                  | Foreign Key ke `users.id`; wajib diisi              |
| `month`        | DATE                     | Bulan budget; wajib diisi                            |
| `total_budget` | NUMERIC(15,2)            | Total budget; wajib diisi dan harus lebih dari nol  |
| `created_at`   | TIMESTAMP WITH TIME ZONE | Waktu data dibuat; default waktu saat ini           |
| `updated_at`   | TIMESTAMP WITH TIME ZONE | Waktu data diperbarui; default waktu saat ini        |

**Aturan:**

- `id` merupakan Primary Key dan nilainya dibuat otomatis oleh database sebagai IDENTITY.
- `user_id` merupakan Foreign Key ke `users.id`; setiap budget harus dimiliki pengguna yang ada.
- `user_id`, `month`, dan `total_budget` wajib diisi.
- Satu pengguna hanya boleh memiliki satu budget untuk setiap bulan.
- `month` menggunakan tanggal pertama setiap bulan.
- `total_budget` harus lebih dari nol; backend menolak nilai nol atau negatif.
- `created_at` dan `updated_at` secara default menggunakan waktu saat ini saat baris dibuat. `updated_at` tidak berubah otomatis ketika baris diperbarui; backend harus mengaturnya saat melakukan perubahan.

Contoh:

`2026-12-01` mewakili anggaran Desember 2026.

**Query PostgreSQL:**

```sql
CREATE TABLE monthly_budgets (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    month DATE NOT NULL,
    total_budget NUMERIC(15,2) NOT NULL CHECK (total_budget > 0),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE (user_id, month)
);
```

**Pembahasan query:**

- `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY` membuat ID bilangan bulat secara otomatis dan menjadikannya pengenal unik setiap baris.
- `user_id INTEGER NOT NULL` menyimpan ID pemilik budget dan mewajibkan nilainya tersedia. `REFERENCES users(id)` menjadikannya Foreign Key yang harus merujuk ke pengguna yang ada.
- `month DATE NOT NULL` menyimpan bulan budget sebagai tanggal dan mewajibkan nilainya tersedia. Gunakan tanggal pertama bulan tersebut, misalnya `2026-12-01` untuk Desember 2026.
- `total_budget NUMERIC(15,2)` menyimpan jumlah budget dengan presisi dua angka desimal. `CHECK (total_budget > 0)` menolak nilai nol dan negatif.
- `created_at` dan `updated_at` menyimpan waktu beserta zona waktunya. `DEFAULT CURRENT_TIMESTAMP` mengisi waktu saat ini jika nilai tidak diberikan saat baris dibuat.
- `UNIQUE (user_id, month)` memastikan setiap pengguna hanya memiliki satu budget untuk bulan yang sama.
- Default `updated_at` hanya berlaku saat baris dibuat; nilainya tidak diperbarui otomatis ketika baris diubah. Backend harus mengaturnya saat melakukan perubahan.

### 3.3 `categories`

Menyimpan kategori pengeluaran yang dibuat pengguna untuk suatu bulan.

| Column              | Data Type                | Description                                                |
| ------------------- | ------------------------ | ---------------------------------------------------------- |
| `id`                | INTEGER                  | Primary Key; dibuat otomatis sebagai IDENTITY             |
| `monthly_budget_id` | INTEGER                  | Foreign Key ke `monthly_budgets.id`; wajib diisi           |
| `name`              | VARCHAR(100)             | Nama kategori; wajib diisi, maksimum 100 karakter          |
| `created_at`        | TIMESTAMP WITH TIME ZONE | Waktu kategori dibuat; default waktu saat ini              |
| `updated_at`        | TIMESTAMP WITH TIME ZONE | Waktu kategori diperbarui; default waktu saat ini           |

**Aturan:**

- `id` merupakan Primary Key dan nilainya dibuat otomatis oleh database sebagai IDENTITY.
- `monthly_budget_id` merupakan Foreign Key ke `monthly_budgets.id` dan wajib diisi.
- `name` wajib diisi dan panjangnya maksimum 100 karakter.
- Nama kategori harus unik dalam satu monthly budget; backend mengharapkan pelanggaran duplikasi ditolak database.
- `created_at` dan `updated_at` secara default menggunakan waktu saat ini saat baris dibuat. `updated_at` tidak berubah otomatis ketika baris diperbarui; backend harus mengaturnya saat melakukan perubahan.
- Setiap kategori terhubung dengan satu monthly budget.
- Pengguna dapat membuat dan mengubah nama kategori.
- Kategori setiap bulan berdiri sendiri.
- Tidak membutuhkan kolom `is_active`.

**Copy Previous Month:**

Ketika pengguna menyalin budget bulan sebelumnya:

- Kategori dibuat sebagai data baru dengan ID baru.
- Nama kategori dan alokasinya disalin.
- Perubahan kategori pada bulan baru tidak mengubah bulan sebelumnya.

**Query PostgreSQL:**

```sql
CREATE TABLE categories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    monthly_budget_id INTEGER NOT NULL REFERENCES monthly_budgets(id),
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE (monthly_budget_id, name)
);
```

**Pembahasan query:**

- `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY` membuat ID bilangan bulat secara otomatis dan menjadikannya pengenal unik setiap baris.
- `monthly_budget_id INTEGER NOT NULL` menyimpan ID budget bulanan yang menaungi kategori dan mewajibkan nilainya tersedia. `REFERENCES monthly_budgets(id)` memastikan budget tersebut ada.
- `name VARCHAR(100) NOT NULL` menyimpan nama kategori dengan panjang maksimum 100 karakter dan mewajibkan nilai nama.
- `UNIQUE (monthly_budget_id, name)` mencegah nama kategori yang sama dibuat dua kali dalam satu budget bulanan.
- `created_at` dan `updated_at` menyimpan waktu beserta zona waktunya. `DEFAULT CURRENT_TIMESTAMP` mengisi waktu saat ini jika nilai tidak diberikan saat baris dibuat.
- Default `updated_at` tidak berjalan ulang secara otomatis saat baris diubah; backend harus mengaturnya saat melakukan perubahan.

### 3.4 `budget_allocations`

Menyimpan jumlah alokasi untuk kategori pengeluaran atau Savings. Tabel ini tidak menyimpan total pengeluaran; nilai tersebut dihitung dari tabel `spending`.

| Column              | Data Type                | Description                                           |
| ------------------- | ------------------------ | ----------------------------------------------------- |
| `id`                | INTEGER                  | Primary Key; dibuat otomatis sebagai IDENTITY        |
| `monthly_budget_id` | INTEGER                  | Foreign Key ke `monthly_budgets.id`; wajib diisi     |
| `category_id`       | INTEGER                  | Foreign Key ke `categories.id`; NULL untuk Savings   |
| `allocation_type`   | VARCHAR(20)              | Jenis alokasi: `category` atau `savings`              |
| `amount`            | NUMERIC(15,2)            | Jumlah alokasi; wajib dan tidak boleh negatif         |
| `created_at`        | TIMESTAMP WITH TIME ZONE | Waktu data dibuat                                     |
| `updated_at`        | TIMESTAMP WITH TIME ZONE | Waktu data diperbarui                                 |

**Aturan:**

- `id` merupakan Primary Key dan nilainya dibuat otomatis oleh database sebagai IDENTITY.
- `monthly_budget_id` merupakan Foreign Key ke `monthly_budgets.id` dan wajib diisi.
- `category_id` merupakan Foreign Key ke `categories.id`; kolom ini boleh NULL untuk Savings.
- `allocation_type` wajib diisi dan hanya boleh bernilai `category` atau `savings`.
- `amount` wajib diisi dan tidak boleh negatif.
- `category_id` harus mengikuti jenis alokasi.
- Setiap kategori hanya boleh memiliki satu alokasi dalam satu bulan.
- Setiap bulan hanya boleh memiliki satu alokasi Savings.
- `created_at` dan `updated_at` secara default menggunakan waktu saat ini saat baris dibuat. `updated_at` tidak berubah otomatis ketika baris diperbarui; backend harus mengaturnya saat melakukan perubahan.
- Saat kategori dihapus, alokasi dan catatan pengeluarannya ikut dihapus melalui relasi `ON DELETE CASCADE`.

**Allocation Type:**

Ada dua jenis alokasi:

1. `category` — alokasi untuk kategori pengeluaran seperti Food, Transportation, dan Shopping.
2. `savings` — alokasi khusus untuk tabungan.

Contoh:

| allocation_type | category_id |    amount |
| --------------- | ----------- | --------: |
| category        | 1           | 1.000.000 |
| category        | 2           |   500.000 |
| category        | 3           |   300.000 |
| savings         | NULL        | 1.200.000 |

**Spending:**

Jumlah pengeluaran untuk kategori dihitung dengan menjumlahkan `spending.amount` berdasarkan `allocation_id`. Setiap catatan memiliki tanggal; aplikasi tidak menyimpan merchant atau deskripsi pembelian.

`Remaining = allocation.amount - SUM(spending.amount)`

**Percentage:**

Persentase tidak disimpan di database karena bisa dihitung dari jumlah alokasi dan total budget.

`Percentage = (amount / total_budget) × 100`

**Query PostgreSQL:**

```sql
CREATE TABLE budget_allocations (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    monthly_budget_id INTEGER NOT NULL REFERENCES monthly_budgets(id),
    category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
    allocation_type VARCHAR(20) NOT NULL,
    amount NUMERIC(15,2) NOT NULL CHECK (amount >= 0),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CHECK (allocation_type IN ('category', 'savings')),

    CHECK (
        (allocation_type = 'category' AND category_id IS NOT NULL)
        OR
        (allocation_type = 'savings' AND category_id IS NULL)
    )
);
```

**Pembahasan query:**

- `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY` membuat ID bilangan bulat secara otomatis dan menjadikannya pengenal unik setiap baris.
- `monthly_budget_id INTEGER NOT NULL REFERENCES monthly_budgets(id)` mewajibkan alokasi terhubung dengan budget bulanan yang ada.
- `category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE` menghubungkan alokasi kategori ke kategori yang ada. Kolom ini boleh `NULL` untuk alokasi Savings.
- `allocation_type VARCHAR(20) NOT NULL` menyimpan jenis alokasi dan mewajibkan nilainya. `CHECK (allocation_type IN (...))` membatasi nilainya ke `category` atau `savings`.
- `CHECK` yang memeriksa `allocation_type` dan `category_id` memastikan alokasi `category` memiliki kategori, sedangkan alokasi `savings` tidak memiliki `category_id`.
- `amount NUMERIC(15,2) NOT NULL CHECK (amount >= 0)` mewajibkan jumlah alokasi dan menolak nilai negatif.
- `ON DELETE CASCADE` pada `category_id` menghapus alokasi kategori ketika kategorinya dihapus.
- `created_at` dan `updated_at` memiliki default waktu saat ini ketika baris dibuat. Perubahan `updated_at` saat baris diperbarui ditangani backend.
- Aturan unik satu alokasi per kategori dan satu Savings per bulan dijelaskan di bagian 5.6 dan memerlukan constraint/index tambahan. Query ini juga tidak memastikan kategori dan budget yang dirujuk berasal dari monthly budget yang sama; backend harus memvalidasi kesesuaian tersebut.

### 3.5 `spending`

Menyimpan setiap catatan pengeluaran pada alokasi kategori. Catatan ini memungkinkan jumlah pengeluaran dihitung dan satu catatan terakhir dibatalkan.

| Column           | Data Type                | Description                                         |
| ---------------- | ------------------------ | --------------------------------------------------- |
| `id`             | INTEGER                  | Primary Key; dibuat otomatis sebagai IDENTITY      |
| `allocation_id`  | INTEGER                  | Foreign Key ke `budget_allocations.id`; wajib diisi |
| `amount`         | NUMERIC(15,2)            | Nilai pengeluaran; harus lebih dari nol             |
| `spending_date`  | DATE                     | Tanggal pengeluaran; wajib diisi                    |
| `created_at`     | TIMESTAMP WITH TIME ZONE | Waktu catatan dibuat                                |

```sql
CREATE TABLE spending (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    allocation_id INTEGER NOT NULL
        REFERENCES budget_allocations(id) ON DELETE CASCADE,
    amount NUMERIC(15,2) NOT NULL CHECK (amount > 0),
    spending_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Backend hanya menerima catatan untuk alokasi kategori dan memvalidasi agar `spending_date` berada di bulan budget yang dipilih. Foreign Key dengan `ON DELETE CASCADE` menghapus catatan ketika alokasinya dihapus.

---

## 4. Entity Relationships

Hubungan antar tabel:

| Relationship                         | Type        | Description                                        |
| ------------------------------------ | ----------- | -------------------------------------------------- |
| Users → Monthly Budgets              | One-to-Many | Satu pengguna dapat memiliki banyak budget bulanan |
| Monthly Budgets → Categories         | One-to-Many | Satu budget memiliki banyak kategori               |
| Monthly Budgets → Budget Allocations | One-to-Many | Satu budget memiliki banyak alokasi                |
| Categories → Budget Allocations      | One-to-One  | Satu kategori memiliki satu alokasi                |
| Budget Allocations → Spending        | One-to-Many | Satu alokasi kategori memiliki banyak catatan       |

### ERD

```mermaid
erDiagram
    USERS ||--o{ MONTHLY_BUDGETS : owns
    MONTHLY_BUDGETS ||--o{ CATEGORIES : contains
    MONTHLY_BUDGETS ||--o{ BUDGET_ALLOCATIONS : contains
    CATEGORIES ||--o| BUDGET_ALLOCATIONS : assigned_to
    BUDGET_ALLOCATIONS ||--o{ SPENDING : records
```

Catatan:

- `category_id` pada `budget_allocations` boleh NULL untuk Savings.
- Hubungan kategori dan alokasi harus berasal dari monthly budget yang sama.
- Alokasi Savings tidak memiliki kategori dan tidak memiliki catatan pengeluaran.

---

## 5. Database Constraints & Application Validation

Bagian ini membedakan constraint database dari validasi yang saat ini dilakukan oleh backend.

### 5.1 Unique Monthly Budget

Satu pengguna hanya boleh memiliki satu budget untuk bulan yang sama.

```sql
UNIQUE (user_id, month)
```

### 5.2 Valid Amounts

```sql
-- monthly_budgets
CHECK (total_budget > 0)

-- budget_allocations
CHECK (amount >= 0)

-- spending
CHECK (amount > 0)
```

Budget bulanan harus positif. Alokasi boleh bernilai nol saat kategori atau budget baru dibuat. Catatan pengeluaran harus positif.

### 5.3 Spending vs Allocation

Backend saat ini memeriksa bahwa catatan pengeluaran bernilai positif, tanggalnya berada di bulan budget yang dipilih, dan alokasinya merupakan alokasi kategori. Backend **belum membandingkan jumlah pengeluaran kumulatif dengan jumlah alokasi**, sehingga overspending belum dijamin oleh database maupun route API.

### 5.4 Valid Allocation Type

Hanya menerima dua jenis alokasi.

```sql
CHECK (allocation_type IN ('category', 'savings'))
```

### 5.5 Category ID Consistency

- `category` harus memiliki `category_id`.
- `savings` harus memiliki `category_id` bernilai NULL.

```sql
CHECK (
    (allocation_type = 'category' AND category_id IS NOT NULL)
    OR
    (allocation_type = 'savings' AND category_id IS NULL)
)
```

### 5.6 Unique Category Allocation

Index unik parsial berikut memastikan setiap kategori hanya memiliki satu alokasi per budget bulanan dan setiap budget bulanan hanya memiliki satu alokasi Savings.

```sql
CREATE UNIQUE INDEX unique_category_allocation
ON budget_allocations (monthly_budget_id, category_id)
WHERE allocation_type = 'category';
```

```sql
CREATE UNIQUE INDEX unique_savings_allocation
ON budget_allocations (monthly_budget_id)
WHERE allocation_type = 'savings';
```

Index pertama hanya berlaku untuk baris dengan `allocation_type = 'category'`, sehingga kombinasi budget dan kategori tidak dapat diduplikasi. Index kedua hanya berlaku untuk baris Savings, sehingga satu budget tidak dapat memiliki lebih dari satu alokasi Savings.

### 5.7 Foreign Key

Setiap Foreign Key harus merujuk ke data yang benar-benar tersedia.

Contohnya:

- `monthly_budgets.user_id` → `users.id`
- `categories.monthly_budget_id` → `monthly_budgets.id`
- `budget_allocations.monthly_budget_id` → `monthly_budgets.id`
- `budget_allocations.category_id` → `categories.id`
- `spending.allocation_id` → `budget_allocations.id`

Penghapusan kategori melalui backend mengandalkan `ON DELETE CASCADE` dari kategori ke alokasi dan dari alokasi ke catatan pengeluaran.

### 5.8 Allocation Limit

Backend saat ini mengizinkan total alokasi kurang dari total budget agar pengguna dapat melengkapi budget secara bertahap. Saat alokasi ditambah atau diubah, backend menolak total alokasi yang melebihi total budget. Mengurangi total budget di bawah jumlah alokasi yang sudah ada dapat membuat alokasi melebihi budget dan menampilkan peringatan di dashboard. Tidak ada kewajiban untuk mencapai tepat 100% dan tidak ada status setup selesai yang disimpan.

Pemeriksaan batas alokasi dilakukan di backend, bukan melalui constraint lintas baris di database.

### 5.9 NOT NULL

Kolom wajib tidak boleh kosong.

Contoh:

- `users.email`
- `users.username`
- `users.password_hash`
- `users.currency`
- `monthly_budgets.user_id`
- `monthly_budgets.month`
- `monthly_budgets.total_budget`
- `categories.monthly_budget_id`
- `categories.name`
- `budget_allocations.monthly_budget_id`
- `budget_allocations.allocation_type`
- `budget_allocations.amount`
- `spending.allocation_id`
- `spending.amount`
- `spending.spending_date`

`category_id` boleh NULL untuk Savings.

### 5.10 Unique Email

Satu email hanya boleh digunakan untuk satu akun.

```sql
UNIQUE (email)
```

---

## 6. Data Types & General Rules

### Primary Key

Semua kolom `id` menggunakan:

`INTEGER GENERATED ALWAYS AS IDENTITY`

Foreign Key menggunakan tipe `INTEGER` agar sesuai dengan Primary Key yang dirujuk.

### Money

Kolom uang menggunakan:

`NUMERIC(15,2)`

Diterapkan pada:

- `monthly_budgets.total_budget`
- `budget_allocations.amount`
- `spending.amount`

### Date & Timestamp

- `month` menggunakan `DATE`.
- `spending.spending_date` menggunakan `DATE`.
- `created_at` menggunakan `TIMESTAMP WITH TIME ZONE`.
- `updated_at` menggunakan `TIMESTAMP WITH TIME ZONE`.

### Password

Password di-hash menggunakan Argon2id oleh backend sebelum disimpan.

---

## 7. Important Business Rules

Berikut keputusan utama yang memengaruhi cara database bekerja.

1. Budget dibuat berdasarkan bulan kalender.
2. Setiap pengguna hanya memiliki satu budget untuk setiap bulan.
3. Budget bulan baru tidak otomatis menyalin bulan sebelumnya.
4. Pengguna dapat membuat kategori dari awal atau menyalin kategori bulan sebelumnya.
5. Kategori yang disalin menjadi data baru.
6. Savings merupakan alokasi tersendiri, bukan kategori pengeluaran.
7. Setiap bulan hanya memiliki satu alokasi Savings.
8. Total alokasi boleh kurang dari total budget, tetapi backend menolak total alokasi yang melebihinya.
9. Budget boleh dibuat dan disimpan sebelum alokasi selesai.
10. Setiap pengeluaran disimpan sebagai catatan dengan jumlah dan tanggal pada tabel `spending`.
11. Backend belum menolak pengeluaran kumulatif yang melebihi jumlah alokasi kategori.
12. Perubahan pada satu bulan tidak boleh mengubah data bulan lain.
13. Pengguna hanya boleh mengakses dan mengubah data miliknya sendiri.
14. Validasi kepemilikan data dilakukan oleh backend berdasarkan user yang sedang login.

---

## 8. Authentication & Data Security

SpendWise menggunakan autentikasi email dan password.

Keputusan:

- Open Registration: siapa pun yang memiliki link aplikasi dapat mendaftar.
- Email dan password digunakan untuk login.
- Setelah registrasi berhasil, pengguna otomatis login.
- Pengguna dapat login dan logout.
- Dashboard tidak dapat diakses tanpa autentikasi.
- Setiap pengguna hanya dapat mengakses data miliknya sendiri.
- Password asli tidak pernah disimpan di database.

Backend harus memeriksa kepemilikan data sebelum menjalankan operasi baca, tambah, ubah, atau hapus.

---

## 9. Tables Used by the Backend

Kolom yang digunakan backend:

**`users`**

- `id`
- `username`
- `email`
- `password_hash`
- `currency`
- `created_at`

**`monthly_budgets`**

- `id`
- `user_id`
- `month`
- `total_budget`
- `created_at`
- `updated_at`

**`categories`**

- `id`
- `monthly_budget_id`
- `name`
- `created_at`
- `updated_at`

**`budget_allocations`**

- `id`
- `monthly_budget_id`
- `category_id`
- `allocation_type`
- `amount`
- `created_at`
- `updated_at`

**`spending`**

- `id`
- `allocation_id`
- `amount`
- `spending_date`
- `created_at`

---

## 10. Database Design Status

Dokumen ini menggambarkan tabel dan relasi yang digunakan oleh query backend saat ini. Repository belum memiliki migration atau berkas inisialisasi skema yang dapat dijalankan otomatis.

Untuk database baru, jalankan definisi tabel pada Bagian 3 dalam urutan dependensinya, kemudian buat partial unique indexes pada Bagian 5.6. Untuk database yang sudah ada, gunakan migration yang sesuai; jangan menjalankan `CREATE TABLE` sebagai pengganti perubahan skema.
