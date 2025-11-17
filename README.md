
# AIMonk Full-Stack Nested Tags Tree Application
### React (Vite) + Flask + MySQL

This project is a complete implementation of the **AIMonk Full-Stack Coding Assignment**, featuring a recursive nested-tag editor with UI editing, backend persistence, and MySQL storage.

---

#  Features

###  Nested Tag Tree (Fully Recursive)
- Every node has:
  - `name`
  - either `data` (string) OR `children` (array)
- Unlimited nesting depth

###  Add Child Logic
- If a node contains `data`, it’s replaced by:
  ```json
  { "children": [ { "name": "New Child", "data": "Data" } ] }
  ```
- If it already has children, a new child is appended.

###  Editable Fields
- Click tag name → rename
- Input for editing `data`
- Press Enter or blur to save

###  Collapsible Tags
- “v” = expanded  
- “>” = collapsed  
- All nodes (including root) are collapsible

###  Export & Save
- Shows clean JSON output
- Saves to backend (POST)
- Updates existing tree (PUT)

###  Data Persistence
- Trees are saved in MySQL as JSON
- Upon reload, all saved trees are fetched and rendered

---

#  Project Structure

```
aimonk_fullstack_project/
│
├── backend/           # Flask backend API
│   ├── app.py
│   ├── db.py
│   ├── schema.sql
│   ├── requirements.txt
│   └── README_backend.md
│
└── frontend/          # React (Vite) frontend
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    ├── package.json
    └── src/
        ├── App.jsx
        ├── api.js
        ├── main.jsx
        ├── styles.css
        └── components/
            └── TagView.jsx
```

---

#  Backend Setup (Flask + MySQL)

### 1️⃣Create Database
Run:

```sql
mysql -u root -p < backend/schema.sql
```

This creates:
- Database: `aimonk`
- Table: `trees`

---

### 2️⃣Create Virtual Environment

```
cd backend
python -m venv venv
venv\Scripts\activate
```

---

### 3️⃣Install Requirements

```
pip install -r requirements.txt
```

---

### 4️⃣ Start Backend

```
python app.py
```

Backend runs at:

```
http://localhost:5000
```

---

#  Frontend Setup (React + Vite)

### 1️⃣ Install Dependencies

```
cd frontend
npm install
```

---

### 2Add `.env` File

Create:

```
VITE_API_URL=http://localhost:5000
```

---

### Run Frontend

```
npm run dev
```

Frontend runs at something like:

```
http://localhost:5173
```

---

#  API Endpoints

###  GET `/trees`
Fetch all saved trees.

###  POST `/trees`
Save a new tree.

###  PUT `/trees/<id>`
Update existing tree.

All trees stored as JSON inside MySQL.

---

#  UI Highlights

- Beautiful collapsible blue headers  
- Each level of recursion editable  
- Smooth UX for adding children  
- JSON export matches assignment format exactly  
- Multiple trees rendered together  

---

#  Workflow

1. React UI loads all trees via Flask GET `/trees`
2. User edits name, data, adds children, collapses nodes
3. UI updates the entire tree object
4. On EXPORT:
   - JSON is printed
   - Tree is saved to backend using POST or PUT
5. MySQL stores JSON for future use

---

#  Manual Testing

- Add multiple nested children  
- Collapse and expand at every level  
- Edit `data` fields and names  
- Export JSON and verify correctness  
- Restart backend & reload frontend → saved trees should appear  


