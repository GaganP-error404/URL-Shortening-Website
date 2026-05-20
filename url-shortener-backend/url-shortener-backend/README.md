# URL Shortener Backend

Spring Boot 3 + Java 17 backend for a JWT-authenticated URL shortener. It uses PostgreSQL, Spring Data JPA, Spring Security, validation, CORS, and a layered production-friendly structure.

## Tech Stack

- Java 17
- Spring Boot 3.3.5
- Spring Web
- Spring Data JPA
- Spring Security
- JWT with `jjwt`
- PostgreSQL
- Maven

## Folder Structure

```text
src/main/java/com/portfolio/urlshortener
├── config
├── controller
├── dto
├── entity
├── exception
├── repository
├── security
└── service
```

## Database Setup

Create the PostgreSQL database before running the app:

```sql
CREATE DATABASE url_shortener_db;
```

Default credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/url_shortener_db
spring.datasource.username=postgres
spring.datasource.password=postgres
```

Tables are created automatically by JPA using:

```properties
spring.jpa.hibernate.ddl-auto=update
```

## Run In IntelliJ

1. Open this folder in IntelliJ as a Maven project.
2. Make sure PostgreSQL is running.
3. Run:

```bash
mvn clean install
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

Frontend CORS origin is configured for:

```text
http://localhost:5173
```

## API Documentation

### Register

`POST /api/auth/register`

Request:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "tokenType": "Bearer",
  "userId": 1,
  "name": "Aarav Sharma",
  "email": "aarav@example.com"
}
```

### Login

`POST /api/auth/login`

Request:

```json
{
  "email": "aarav@example.com",
  "password": "secret123"
}
```

### Create Short URL

`POST /api/urls`

Header:

```text
Authorization: Bearer <token>
```

Request:

```json
{
  "originalUrl": "https://example.com/very-long-page",
  "customAlias": "portfolio",
  "expiresAt": "2026-12-31T23:59:00"
}
```

Response:

```json
{
  "id": 1,
  "originalUrl": "https://example.com/very-long-page",
  "shortCode": "portfolio",
  "shortUrl": "http://localhost:8080/portfolio",
  "clickCount": 0,
  "createdAt": "2026-05-20T11:30:00",
  "expiresAt": "2026-12-31T23:59:00",
  "expired": false
}
```

For auto-generated codes, omit `customAlias`.

### List Dashboard URLs

`GET /api/urls`

Header:

```text
Authorization: Bearer <token>
```

### Delete URL

`DELETE /api/urls/{id}`

Header:

```text
Authorization: Bearer <token>
```

### Public Redirect

`GET /{shortCode}`

Example:

```text
http://localhost:8080/portfolio
```

This endpoint is public and does not require authentication.

## Common Error Fixes

- `Connection refused`: Start PostgreSQL and verify it is listening on port `5432`.
- `database "url_shortener_db" does not exist`: Run `CREATE DATABASE url_shortener_db;`.
- `password authentication failed`: Update `spring.datasource.username` and `spring.datasource.password`.
- CORS error from React: Confirm frontend runs at `http://localhost:5173`.
- `401 Unauthorized`: Log in again and ensure the `Authorization` header uses `Bearer <token>`.
- Custom alias conflict: Use a different alias or leave it blank for an auto-generated code.

## Security Note

For production, change `app.jwt.secret`, move credentials to environment variables, and use HTTPS.
