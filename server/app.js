const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/database");

const errorMiddleware =
    require("./middleware/errorMiddleware");

// Load environment variables
dotenv.config();

// Connect Database
connectDB();

const app = express();

// ===============================
// SECURITY
// ===============================

app.use(helmet());

// ===============================
// CORS
// ===============================

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true
    })
);

// ===============================
// BODY PARSERS
// ===============================

app.use(
    express.json({
        limit: "10kb"
    })
);

app.use(
    express.urlencoded({
        extended: true,
        limit: "10kb"
    })
);

app.use(cookieParser());

// ===============================
// RATE LIMITING
// ===============================

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

// Stricter limit for authentication
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message:
            "Too many authentication attempts. Please try again later."
    }
});

// ===============================
// ROUTES
// ===============================

const authRoutes =
    require("./routes/authRoutes");

const vendorRoutes =
    require("./routes/vendorRoutes");

const productRoutes =
    require("./routes/productRoutes");

const categoryRoutes =
    require("./routes/categoryRoutes");

const cartRoutes =
    require("./routes/cartRoutes");

const orderRoutes =
    require("./routes/orderRoutes");

const paymentRoutes =
    require("./routes/paymentRoutes");

const adminRoutes =
    require("./routes/adminRoutes");

const reviewRoutes =
    require("./routes/reviewRoutes");

const wishlistRoutes =
    require("./routes/wishlistRoutes");

const notificationRoutes =
    require("./routes/notificationRoutes");

// ===============================
// HEALTH CHECK
// ===============================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message:
            "LocalMart Backend Running Successfully 🚀"
    });
});

// ===============================
// API ROUTES
// ===============================

app.use(
    "/api/auth",
    authLimiter,
    authRoutes
);

app.use(
    "/api/vendors",
    vendorRoutes
);

app.use(
    "/api/products",
    productRoutes
);

app.use(
    "/api/categories",
    categoryRoutes
);

app.use(
    "/api/cart",
    cartRoutes
);

app.use(
    "/api/orders",
    orderRoutes
);

app.use(
    "/api/payments",
    paymentRoutes
);

app.use(
    "/api/admin",
    adminRoutes
);

app.use(
    "/api/reviews",
    reviewRoutes
);

app.use(
    "/api/wishlist",
    wishlistRoutes
);

app.use(
    "/api/notifications",
    notificationRoutes
);

// ===============================
// 404 HANDLER
// KEEP THIS AFTER ALL ROUTES
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// ===============================
// CENTRAL ERROR HANDLER
// KEEP THIS LAST
// ===============================

app.use(errorMiddleware);

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `🚀 Server running on port ${PORT}`
    );
});