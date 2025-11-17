# Backend (Flask)

## Setup
1. Create MySQL database and table using `schema.sql`
   - `mysql -u root -p < schema.sql`
2. Set environment variables as needed:
   - DB_HOST (default: localhost)
   - DB_USER (default: root)
   - DB_PASSWORD (default: password)
   - DB_NAME (default: aimonk)
3. Install Python deps:
   - `pip install -r requirements.txt`
4. Run backend:
   - `python app.py`

The API endpoints:
- GET /trees        -> list all saved trees
- POST /trees       -> create new tree (send JSON body for tree)
- PUT /trees/<id>   -> update existing tree with JSON body