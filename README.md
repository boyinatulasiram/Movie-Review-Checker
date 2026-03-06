# Movie Browser - MongoDB Implementation

A full-stack movie browsing application demonstrating advanced MongoDB features including **pagination**, **filtering**, **indexing**, and **search queries**.

## Core Features Implementation

### 1. Pagination

**Backend Implementation** (`backend/routes/movies.js`):
```javascript
const page = parseInt(req.query.page) - 1 || 0;
const limit = parseInt(req.query.limit) || 5;

const movies = await Movie.find({ name: { $regex: search, $options: "i" } })
    .where("genre").in([...genre])
    .sort(sortBy)
    .skip(page * limit)    // Skip documents for previous pages
    .limit(limit);         // Limit results per page

const total = await Movie.countDocuments({
    genre: { $in: [...genre] },
    name: { $regex: search, $options: "i" }
});
```

**Key Concepts**:
- `.skip()` - Skips documents based on page number
- `.limit()` - Restricts number of documents returned
- `countDocuments()` - Gets total count for pagination metadata

**Frontend** (`frontend/src/components/Pagination.jsx`):
- Calculates total pages: `Math.ceil(total / limit)`
- Handles page navigation with Previous/Next buttons
- Resets to page 1 when filters change

---

### 2. Filtering

**Multi-Genre Filtering** (`backend/routes/movies.js`):
```javascript
let genre = req.query.genre || "All";

genre === "All"
    ? (genre = [...genreOptions])
    : (genre = req.query.genre.split(","));

const movies = await Movie.find({ name: { $regex: search, $options: "i" } })
    .where("genre")
    .in([...genre])    // MongoDB $in operator for array matching
```

**Key Concepts**:
- `.where().in()` - Matches documents where genre array contains any selected genre
- Supports multiple genre selection
- Dynamic genre list from database

**Frontend** (`frontend/src/components/Genre.jsx`):
- Checkbox-based multi-select
- Array state management for selected genres
- Real-time filter updates

---

### 3. Search Queries

**Case-Insensitive Text Search** (`backend/routes/movies.js`):
```javascript
const search = req.query.search || "";

const movies = await Movie.find({ 
    name: { 
        $regex: search,      // Regular expression pattern matching
        $options: "i"        // Case-insensitive flag
    } 
})
```

**Key Concepts**:
- `$regex` - MongoDB regular expression operator
- `$options: "i"` - Case-insensitive search
- Partial string matching (e.g., "dark" matches "The Dark Knight")

**Frontend** (`frontend/src/components/Search.jsx`):
- Real-time search with onChange event
- Debounced API calls for performance
- Resets pagination on search

---

### 4. Sorting & Indexing

**Dynamic Sorting** (`backend/routes/movies.js`):
```javascript
let sort = req.query.sort || "rating";
req.query.sort ? (sort = req.query.sort.split(",")) : (sort = [sort]);

let sortBy = {};
if (sort[1]) {
    sortBy[sort[0]] = sort[1];    // e.g., { rating: "desc" }
} else {
    sortBy[sort[0]] = "asc";
}

const movies = await Movie.find(...)
    .sort(sortBy);    // MongoDB sort operation
```

**Recommended Indexes** (for optimal performance):
```javascript
// Add these indexes to your MongoDB collection
db.movies.createIndex({ name: "text" });           // Text search
db.movies.createIndex({ genre: 1 });               // Genre filtering
db.movies.createIndex({ rating: -1 });             // Rating sort
db.movies.createIndex({ year: -1 });               // Year sort
db.movies.createIndex({ name: 1, genre: 1 });      // Compound index
```

**Key Concepts**:
- `.sort()` - Orders results by specified field
- Indexes improve query performance significantly
- Compound indexes for multi-field queries

---

## MongoDB Query Pipeline

**Complete Query Flow**:
```javascript
Movie.find({ name: { $regex: search, $options: "i" } })  // 1. Search
    .where("genre").in([...genre])                        // 2. Filter
    .sort(sortBy)                                         // 3. Sort
    .skip(page * limit)                                   // 4. Paginate (skip)
    .limit(limit);                                        // 5. Paginate (limit)
```

**Execution Order**:
1. **Filter** - Apply search and genre filters
2. **Sort** - Order results
3. **Skip** - Skip to current page
4. **Limit** - Return only page results

---

## Performance Optimization

### Indexing Strategy
```javascript
// Single field indexes
{ name: "text" }      // For text search
{ genre: 1 }          // For genre filtering
{ rating: -1 }        // For rating sort (descending)

// Compound index for common query patterns
{ genre: 1, rating: -1 }  // Filter by genre + sort by rating
```

### Query Optimization
- Use `.lean()` for read-only queries (faster)
- Project only needed fields with `.select()`
- Avoid counting on every request (cache total counts)

---

## API Endpoint

**GET** `/api/movies`

**Query Parameters**:
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 5)
- `search` - Search term for movie name
- `genre` - Comma-separated genre list
- `sort` - Sort field and order (e.g., "rating,desc")

**Example Request**:
```
GET /api/movies?page=2&limit=10&search=dark&genre=Action,Thriller&sort=rating,desc
```

**Response**:
```json
{
  "error": false,
  "total": 150,
  "page": 2,
  "limit": 10,
  "genres": ["Action", "Romance", "Fantasy", ...],
  "movies": [...]
}
```

---

## Tech Stack

**Backend**:
- Node.js + Express
- MongoDB + Mongoose
- RESTful API

**Frontend**:
- React + Vite
- Axios for API calls
- CSS3 with animations

---

## Setup & Installation

### Backend
```bash
cd backend
npm install
# Create .env file with MONGODB_URI
npm start
```

### Frontend
```bash
cd frontend
npm install
# Create .env file with VITE_API_URL
npm run dev
```

---

## Key Takeaways

1. **Pagination** - Essential for handling large datasets efficiently
2. **Filtering** - MongoDB's `$in` operator for array field matching
3. **Search** - `$regex` with case-insensitive option for flexible text search
4. **Indexing** - Critical for query performance at scale
5. **Query Chaining** - Mongoose allows elegant query composition

---

## Database Schema

```javascript
{
  name: String,      // Movie title
  img: String,       // Poster image URL
  year: String,      // Release year
  rating: String,    // IMDb rating
  genre: [String]    // Array of genres
}
```

---

## License

MIT
