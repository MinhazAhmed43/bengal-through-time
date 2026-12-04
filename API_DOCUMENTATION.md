# API Documentation — Bengal Through Time

Base URL (Local): `http://127.0.0.1:8000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check (`status: "ok"`) |
| `GET` | `/api/custom-places` | Retrieve user-contributed historical places from SQLite |
| `POST` | `/api/custom-places` | Validate (`Pydantic`) and insert a new custom place |
| `PUT` | `/api/custom-places/{db_id}` | Update an existing custom place by ID |
| `DELETE` | `/api/custom-places/{db_id}` | Delete a custom place by ID |
| `POST` | `/api/ai-assistant` | Generate a rate-limited, cached grounded summary from retrieved context |