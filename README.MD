# 🚀 NASA Dashboard – Near Earth Objects

A full‑stack application that fetches and displays **NASA Near‑Earth Objects (NEO)** for a given date range.  

- **Backend:** Express + TypeScript – provides a clean API with OpenAPI 3 schema.  
- **Frontend:** React (Vite + TS) – sleek dashboard with date picker.
- **API Source:** [NASA NeoWs (Near Earth Object Web Service)](https://api.nasa.gov/).  

---

## 📦 Project Setup

### Requirements
- Node.js >= 18
- npm >= 9

---

### 🔑 NASA API Key

This project requires a NASA API key to fetch Near-Earth Object data.  

- You can quickly generate a free API key from NASA by signing up here: [https://api.nasa.gov/](https://api.nasa.gov/).  
- It’s instant — NASA will email you your key right away.  
- For development or testing, you can also use the special `DEMO_KEY`.  

⚠️ **Important:**  
- `DEMO_KEY` is **heavily rate-limited** ⏳ (only a small number of requests per hour).  
- If you hit the limit, requests will fail with `403: rate limit exceeded`.  
- To avoid this, create your own key and add it to an `.env` file in the `server/` directory:  

```env
API_KEY=your_personal_nasa_api_key
```

✅ If no `API_KEY` is set in `.env`, the backend falls back to using `DEMO_KEY` automatically.

___

### Installation
1. Clone the repo:
   ```bash
   git clone https://github.com/aaamg/nasa-api-proj.git
   cd nasa-api-proj
   ```

2. Install dependencies for both client & server:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. Create a `.env` in the `server/` directory:
   ```env
   API_KEY=your_nasa_api_key   # or leave blank to fallback to DEMO_KEY
   PORT=8888
   ```
___

## ▶️ Running the App

### Backend (Express API)
From `/server`:
```bash
npm run dev
```
Server runs at: [http://localhost:8888](http://localhost:8888)  

### Frontend (React Vite)
From `/client`:
```bash
npm run dev
```
Frontend runs at: [http://localhost:5173](http://localhost:5173)  

---

## 🔌 API Endpoints

### `GET /api/neo`
Fetch near‑Earth objects from NASA within a date range.  

**Query Parameters**
- `start_date` (required) – `YYYY-MM-DD`
- `end_date` (required) – `YYYY-MM-DD`
- `sort_by` (optional) – `size | closeness | velocity` (default = `closeness`)
- You may use the same date for `start_date` and `end_date` to fetch a single day! That is what the frontend does.

**Example**
```http
GET http://localhost:8888/api/neo?start_date=2024-01-01&end_date=2024-01-01&sort_by=size
```

**Response**
```json
{
  "count": 10,
  "objects": [
    {
      "id": "3724393",
      "name": "(2015 OD22)",
      "size": 0.3404,
      "closeness": 65417380.1,
      "velocity": 91415.39,
      "date": "2024-01-01"
    }
  ]
}
```

---

### `GET /api/openapi.json`
Returns the **OpenAPI 3 schema** describing the API.  

### `GET /api/docs`
Simple documentation page with link to schema. Import `openapi.json` into [Swagger Editor](https://editor.swagger.io/) or Postman for interactive API testing.  

---

## 🎨 Frontend Features
- Date picker to choose the scan date.  
- Sorting by **closeness**, **size**, or **velocity**.  
- Dynamic visual styling: Top 3 threats highlighted with warning styles.  

---

## 🛠 Developer Notes
- **Fallback API Key:** If no `API_KEY` is in your `.env`, app uses NASA’s `DEMO_KEY` (heavily rate‑limited ⚠️). Just want to reiterate that over and over.
- For the backend, I would have loved to add more middleware, error handling, tests, and CI/CD if time permitted -- also cacheing responses from NASA to avoid rate limits. Didnt have the time for that though. I would have used redis!
- I am happy with the frontend, it's very simple (outside of the CSS, but usually I work with a designer & figma so I let claude spin something fun up at my direction) -- would have liked to maybe add redux just to show I can use it, but it was overkill for this simple app + time constraints.
- I would have liked to use more TS features but I felt a bit strapped for time so defaulted to more simple JS. 
- I would probably add some photos of asteroids or something fun to the frontend if I had more time too. Just to spice it up.
- Adding swagger for docs would have been nice too.

---

## 📜 License
MIT – Do whatever you want with it.