# Express + MongoDB + Docker Compose

## 📌 Description

This project demonstrates how to create and run an Express application inside a Docker container and integrate it with a MongoDB database using Docker Compose.

---

## ⚙️ Technologies

* Node.js (Express)
* MongoDB
* Docker
* Docker Compose

---

## 🚀 How to Run the Project

### 1. Clone the repository

```bash
https://github.com/kama04/my-express-app
cd your-repo
```

---

### 2. Run containers

```bash
docker compose up --build
```

---

### 3. Open in browser

```text
http://localhost:3000
```

---

## 🔍 Available Routes

| Route     | Description              |
| --------- | ------------------------ |
| `/`       | Welcome message          |
| `/health` | Server health check      |
| `/db`     | MongoDB connection check |

---

## 🐳 Docker

### Dockerfile

* Uses `node:lts` image
* Sets working directory to `/app`
* Installs dependencies
* Exposes port `3000`
* Runs the app using `node app.js` or `npm run dev`

---

## 🧩 Docker Compose

Includes two services:

### 1. app (Express)

* Port: 3000
* Environment variable: `MONGODB_URI`
* Uses volumes for live code sync

### 2. mongo (MongoDB)

* Official `mongo` image
* Persistent storage using volume

---

## 🔄 Live Reload

Thanks to `volumes`, any changes in the source code are automatically reflected without restarting the container.

---

## 🧪 Testing

1. Run:

```bash
docker compose up
```

2. Open:

```text
http://localhost:3000
```

3. Modify `app.js` and refresh the browser — changes should appear automatically.

---

## 🛑 Stop Containers

```bash
docker compose down
```

---

## 📸 Demo

This project demonstrates:

* running Express inside Docker
* integration with MongoDB
* usage of Docker Compose
* live reload with volumes


