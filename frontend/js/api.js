
// Shared API helpers - Member 6

// Send requests to the backend
async function apiRequest(path, method = "GET", data) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data !== undefined) {
        options.body = JSON.stringify(data);
    }

    let response;

    try {
        response = await fetch(`/api${path}`, options);
    } catch (error) {
        throw new Error("Cannot reach the server. Is it running?");
    }

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Server error");
    }

    return result;
}

// Build query strings and skip empty values
function buildQuery(filters = {}) {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            params.set(key, value);
        }
    });

    const query = params.toString();
    return query ? `?${query}` : "";
}

// Get all food items with optional filters
async function getItems(filters = {}) {
    return await apiRequest(`/items${buildQuery(filters)}`);
}

// Get one food item
async function getItemById(id) {
    return await apiRequest(`/items/${encodeURIComponent(id)}`);
}

// Create a food item
async function createItem(data) {
    return await apiRequest("/items", "POST", data);
}

// Update a food item
async function updateItem(id, data) {
    return await apiRequest(
        `/items/${encodeURIComponent(id)}`,
        "PUT",
        data
    );
}

// Delete a food item
async function deleteItem(id) {
    return await apiRequest(
        `/items/${encodeURIComponent(id)}`,
        "DELETE"
    );
}

// Get reviews with optional food item and limit
async function getReviews(foodItemId, limit) {
    const query = buildQuery({
        foodItem: foodItemId,
        limit: limit
    });

    return await apiRequest(`/reviews${query}`);
}

// Submit a new review
async function createReview(data) {
    return await apiRequest("/reviews", "POST", data);
}

// Return the food item image path
function itemImageUrl(item) {
    const image = item?.image || "default-dish.jpg";
    return `/assets/images/items/${encodeURIComponent(image)}`;
}

// Return the review avatar path
function avatarUrl(review) {
    const avatar = review?.avatar || "avatar-default.jpg";
    return `/assets/images/landing/${encodeURIComponent(avatar)}`;
}

// Convert a date into readable relative time
function timeAgo(dateString) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const seconds = Math.max(
        0,
        Math.floor((Date.now() - date.getTime()) / 1000)
    );

    if (seconds < 60) {
        return "Just now";
    }

    const units = [
        ["year", 31536000],
        ["month", 2592000],
        ["week", 604800],
        ["day", 86400],
        ["hour", 3600],
        ["minute", 60]
    ];

    for (const [unit, duration] of units) {
        const count = Math.floor(seconds / duration);

        if (count >= 1) {
            return `${count} ${unit}${count === 1 ? "" : "s"} ago`;
        }
    }

    return "Just now";
}
