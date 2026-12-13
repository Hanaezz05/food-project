# API Test Sheet

All requests go to `http://localhost:3000`. Bodies are JSON (Postman: Body → raw → JSON).
Every error answer looks like `{ "error": "text" }`.

Run `npm run seed` first so there are dishes. Copy a real `_id` from `GET /api/items` and use it where you see `<id>`.
Use `aaaaaaaaaaaaaaaaaaaaaaaa` (24 a's) as a **valid but unknown** id and `abc` as a **bad** id.

## 1. GET /api/items

| Test | Request | Expected status | Expected answer |
|---|---|---|---|
| All dishes | `GET /api/items` | 200 | array of all dishes, newest first |
| Category | `GET /api/items?category=Pizza` | 200 | only Pizza |
| Search | `GET /api/items?search=burger` | 200 | names containing "burger" (any case) |
| Available | `GET /api/items?available=true` | 200 | only `isAvailable: true` |
| Sort | `GET /api/items?sort=price_asc` | 200 | cheapest first (also `price_desc`, `rating_desc`, `newest`) |
| Combined | `GET /api/items?category=Pizza&sort=price_asc` | 200 | pizzas, cheapest first |
| No match | `GET /api/items?category=Soup` | 200 | `[]` |

## 2. GET /api/items/:id

| Test | Request | Expected status | Expected answer |
|---|---|---|---|
| Real id | `GET /api/items/<id>` | 200 | that dish |
| Bad id | `GET /api/items/abc` | 400 | `Invalid item id` |
| Unknown id | `GET /api/items/aaaaaaaaaaaaaaaaaaaaaaaa` | 404 | `Item not found` |

## 3. POST /api/items

Good body:
```json
{ "name": "Test Burger", "category": "Burgers", "price": 120, "shortDesc": "Just a test." }
```

| Test | Body | Expected status | Expected answer |
|---|---|---|---|
| Good | body above | 201 | new dish with `_id`, `image: "default-dish.jpg"`, `rating: 4`, `isAvailable: true` |
| No name | body above without `name` | 400 | `name is required` |
| No category | without `category` | 400 | `category is required` |
| No price | without `price` | 400 | `price is required` |
| No shortDesc | without `shortDesc` | 400 | `shortDesc is required` |
| Empty body | `{}` | 400 | `name is required, category is required, price is required, shortDesc is required` (order may differ) |
| Wrong category | `"category": "Soup"` | 400 | `category must be one of: Burgers, Pizza, Desserts, Drinks` |
| Negative price | `"price": -5` | 400 | `price must be 0 or more` |
| Bad rating | `"rating": 9` | 400 | `rating must be between 0 and 5` |
| Extra field ignored | add `"_id": "123", "hacker": true` | 201 | normal dish, extra fields not saved |

## 4. PUT /api/items/:id

| Test | Request | Body | Expected status | Expected answer |
|---|---|---|---|---|
| Partial update | `PUT /api/items/<id>` | `{ "price": 150 }` | 200 | dish with new price, other fields unchanged |
| Empty body | `PUT /api/items/<id>` | `{}` | 400 | `No data provided to update` |
| Only unknown fields | `PUT /api/items/<id>` | `{ "color": "red" }` | 400 | `No data provided to update` |
| Invalid value | `PUT /api/items/<id>` | `{ "price": -5 }` | 400 | `price must be 0 or more` |
| Wrong category | `PUT /api/items/<id>` | `{ "category": "Soup" }` | 400 | `category must be one of: Burgers, Pizza, Desserts, Drinks` |
| Bad id | `PUT /api/items/abc` | `{ "price": 150 }` | 400 | `Invalid item id` |
| Unknown id | `PUT /api/items/aaaaaaaaaaaaaaaaaaaaaaaa` | `{ "price": 150 }` | 404 | `Item not found` |

## 5. DELETE /api/items/:id

| Test | Request | Expected status | Expected answer |
|---|---|---|---|
| Good | `DELETE /api/items/<id>` | 200 | `{ "message": "Item deleted", "item": {...} }` |
| Same id again | `DELETE /api/items/<id>` | 404 | `Item not found` |
| Bad id | `DELETE /api/items/abc` | 400 | `Invalid item id` |

## 6. GET /api/reviews

| Test | Request | Expected status | Expected answer |
|---|---|---|---|
| All | `GET /api/reviews` | 200 | array, newest first |
| Limit | `GET /api/reviews?limit=3` | 200 | at most 3 |
| Bad limit | `GET /api/reviews?limit=abc` | 200 | limit ignored, all reviews |
| By dish | `GET /api/reviews?foodItem=<id>` | 200 | only that dish's reviews |
| Bad foodItem | `GET /api/reviews?foodItem=abc` | 400 | `Invalid foodItem id` |

## 7. POST /api/reviews

Good body:
```json
{ "customerName": "Mona Ali", "email": "mona@example.com", "rating": 5, "comment": "Delicious!", "foodItem": "<id>" }
```

| Test | Body | Expected status | Expected answer |
|---|---|---|---|
| Good | body above | 201 | the new review |
| Without foodItem | body without `foodItem` | 201 | review with no dish (testimonial) |
| No customerName | without `customerName` | 400 | `customerName is required` |
| No email | without `email` | 400 | `email is required` |
| Bad email | `"email": "mona"` | 400 | `email is not valid` |
| No rating | without `rating` | 400 | `rating is required` |
| Rating too high | `"rating": 9` | 400 | `rating must be a whole number from 1 to 5` |
| Rating not whole | `"rating": 3.5` | 400 | `rating must be a whole number from 1 to 5` |
| No comment | without `comment` | 400 | `comment is required` |
| Bad foodItem | `"foodItem": "abc"` | 400 | `Invalid foodItem id` |
| Unknown foodItem | `"foodItem": "aaaaaaaaaaaaaaaaaaaaaaaa"` | 404 | `Item not found` |

## 8. Unknown route

| Test | Request | Expected status | Expected answer |
|---|---|---|---|
| Unknown URL | `GET /api/xyz` | 404 | `Route not found` |

## 9. Persistence

1. `POST /api/items` with the good body, and `POST /api/reviews` with the good body.
2. Stop the server (Ctrl + C) and start it again (`npm run dev`).
3. `GET /api/items/<new id>` → 200. `GET /api/reviews?foodItem=<id>` → the review is still there.
