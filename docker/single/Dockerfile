FROM bookstore-backend:latest AS backend
FROM bookstore-frontend:latest AS frontend
FROM postgres:18-alpine

USER root
RUN apk add --no-cache nginx openjdk21-jre

COPY --from=backend /app/app.jar /app/app.jar
COPY --from=frontend /usr/share/nginx/html /usr/share/nginx/html
COPY backup_bookstore_db.sql /dump/backup.dump
COPY docker/init-db.sh /docker-entrypoint-initdb.d/01-restore.sh
COPY docker/single/nginx.conf /etc/nginx/http.d/default.conf
COPY docker/single/start.sh /start.sh
RUN chmod +x /start.sh /docker-entrypoint-initdb.d/01-restore.sh

ENV POSTGRES_USER=admin
ENV POSTGRES_PASSWORD=admin
ENV POSTGRES_DB=bookstore
ENV SPRING_DATASOURCE_URL=jdbc:postgresql://127.0.0.1:5432/bookstore
ENV SPRING_DATASOURCE_USERNAME=admin
ENV SPRING_DATASOURCE_PASSWORD=admin
ENV SPRING_JPA_HIBERNATE_DDL_AUTO=none

EXPOSE 80
ENTRYPOINT ["/start.sh"]
