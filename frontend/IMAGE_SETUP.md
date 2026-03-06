# 🎬 Movie Images Setup Guide

## Adding Movie Poster Images

The application now displays movie poster images in a card grid layout. Here's how to add images to your movies:

### Option 1: Update MongoDB Documents

Add an `image_url` field to your movie documents:

```javascript
{
  name: "The Shawshank Redemption",
  genre: ["Drama"],
  rating: 9.3,
  year: 1994,
  image_url: "https://example.com/posters/shawshank.jpg"
}
```

### Option 2: Use Free Movie APIs

**TMDb (The Movie Database)**
1. Sign up at https://www.themoviedb.org/
2. Get API key
3. Fetch poster URLs: `https://image.tmdb.org/t/p/w500/{poster_path}`

**OMDb API**
1. Get key at http://www.omdbapi.com/
2. Fetch movie data including poster URLs

### Option 3: Use Placeholder Images

**Unsplash (Free)**
```
https://source.unsplash.com/300x450/?movie,cinema
```

**Lorem Picsum**
```
https://picsum.photos/300/450
```

### Option 4: Local Images

1. Create `frontend/public/posters/` directory
2. Add poster images (e.g., `movie1.jpg`)
3. Reference as: `/posters/movie1.jpg`

### Recommended Image Specifications

- **Aspect Ratio**: 2:3 (portrait)
- **Dimensions**: 300x450px minimum
- **Format**: JPG or PNG
- **Size**: < 200KB for performance

### Example Update Script

```javascript
// MongoDB update script
db.movies.updateMany(
  {},
  {
    $set: {
      image_url: "https://source.unsplash.com/300x450/?movie"
    }
  }
);
```

### Fallback Behavior

If no `image_url` is provided, the card displays:
- Gray gradient background
- 🎬 Film camera emoji
- Maintains card layout

### Sample Movie Data with Images

```json
[
  {
    "name": "Inception",
    "genre": ["Action", "Sci-Fi", "Thriller"],
    "rating": 8.8,
    "year": 2010,
    "image_url": "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
  },
  {
    "name": "The Dark Knight",
    "genre": ["Action", "Crime", "Drama"],
    "rating": 9.0,
    "year": 2008,
    "image_url": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  }
]
```

### Testing

1. Add `image_url` to at least one movie
2. Refresh the application
3. Verify image loads in card
4. Check fallback for movies without images

### Performance Tips

1. Use CDN-hosted images when possible
2. Optimize image sizes before uploading
3. Consider lazy loading for large datasets
4. Cache images in browser

### Troubleshooting

**Images not loading?**
- Check CORS settings
- Verify URL is accessible
- Check browser console for errors
- Ensure HTTPS for production

**Images look stretched?**
- Use 2:3 aspect ratio
- CSS handles object-fit: cover

**Slow loading?**
- Reduce image file sizes
- Use image optimization services
- Consider progressive JPEGs
