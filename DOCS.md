# 📱 Topix99-Live
Hyperlocal News & Community Updates Platform

---

## 📌 1. Project Overview

### Product Name
**Topix99-Live**

### Vision
A hyperlocal digital community platform combining news, civic awareness, and user-driven updates — starting street-level and scaling city-by-city.

### Description
Topix99-Live is a React Native mobile application designed to deliver:

- Hyperlocal street-level updates
- Multi-topic news aggregation
- User-generated local posts
- Location-based feeds
- Fully configurable content sources

The core focus is:

> “What’s happening near me right now?”

---

## 🏗 2. Technology Stack

### 📱 Mobile Application
- React Native (CLI)
- TypeScript
- React Navigation
- Redux Toolkit / Zustand
- TanStack Query (React Query)
- Axios
- MMKV / AsyncStorage

### 🖥 Backend
- Topix99 API
- Geo-based filtering support
- Admin control panel

### 🔌 Optional Integrations
- Firebase (Authentication + Push Notifications)
- OneSignal (Push Notifications)
- Google Maps / Mapbox (Location Services)

---

## 🚀 3. Core Features

### 3.1 Authentication
- Email / Phone login
- OTP verification
- Token-based authentication
- Profile management

---

### 3.2 Feed System

#### Feed Types
1. Near Me (Radius-based)
2. Area Feed
3. City Feed
4. Topic Feed
5. Global Feed

---

### 3.3 Hyperlocal Filtering

Posts filtered using:
- Latitude
- Longitude
- Radius (500m, 1km, 3km, etc.)

Example API:

GET /posts?lat=17.385&lng=78.4867&radius=1000

---

### 3.4 User Generated Posts

Users can create:
- Title
- Description
- Category
- Auto-detected Location
- Images
- Optional Video
- Visibility Scope (500m / 1km / City)

#### Categories
- Road Issue
- Water Problem
- Power Cut
- Emergency
- Lost & Found
- Events
- Civic Updates
- Business Offers

---

### 3.5 Engagement Features
- Likes
- Comments
- Shares
- Reports
- Save / Bookmark

---

## ⚙ 4. Settings Module

Users can control:

### 4.1 Topics
- Select multiple topics
- Follow / Unfollow topics

### 4.2 Location
- Auto detect
- Manual selection
- Radius selection

### 4.3 News Sources
- Enable / Disable sources
- Add custom RSS feeds
- Country-based filtering

### 4.4 Notifications
- Breaking news alerts
- Topic-based alerts
- Local alerts

---

## 👤 5. Profile Module

- Avatar
- Username
- Bio
- Location
- User posts
- Saved posts
- Activity history
- Followers / Following (future scope)

---

## 🛠 6. Admin Control Panel

Admin capabilities:
- Enable / disable news sources
- Manage categories
- Approve user posts
- Moderate reports
- Pin announcements
- Control trending topics
- Block / suspend users

---

## 🗄 7. Database Design (High-Level)

### Users Table

| Field        | Type      |
|--------------|-----------|
| id           | uuid      |
| name         | string    |
| email        | string    |
| location     | string    |
| preferences  | json      |
| created_at   | timestamp |

---

### Posts Table

| Field              | Type      |
|--------------------|-----------|
| id                 | uuid      |
| user_id            | uuid      |
| title              | string    |
| content            | text      |
| category           | string    |
| latitude           | float     |
| longitude          | float     |
| city               | string    |
| area               | string    |
| visibility_radius  | integer   |
| likes_count        | integer   |
| comments_count     | integer   |
| created_at         | timestamp |

---

### News Table

| Field           | Type      |
|-----------------|-----------|
| id              | uuid      |
| source          | string    |
| topic           | string    |
| location        | string    |
| published_at    | timestamp |
| trending_score  | float     |

---

## 📁 8. Folder Structure

src/
 ├── api/
 ├── components/
 ├── screens/
 ├── navigation/
 ├── store/
 ├── hooks/
 ├── services/
 ├── types/
 ├── assets/
 │     └── logo.png
 └── utils/

---

## 🛡 9. Moderation & Safety

To comply with App Store & Play Store policies:
- Report system
- Profanity filtering
- Rate limiting posts
- Content moderation workflow
- User blocking
- Clear Terms & Conditions
- Privacy Policy

---

## 📅 10. MVP Development Phases

### Phase 1 – Core
- Authentication
- Feed
- Location filtering
- Settings
- Profile

### Phase 2 – Community
- User posts
- Likes / Comments
- Reporting system

### Phase 3 – Admin
- Moderation dashboard
- Source management

### Phase 4 – Advanced
- AI summarization
- Smart ranking algorithm
- Heatmap visualization
- Monetization integration

---

## 💰 11. Monetization Strategy

- Local business sponsored posts
- Premium verified badges
- Sponsored announcements
- In-app ads
- Subscription model (future)

---

## ⚖ 12. Legal Considerations

- Respect open-source API terms
- Provide source attribution
- Follow Google Play News policy
- Comply with IT rules (India)
- Clear user-generated content policy

