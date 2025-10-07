# ===== DOCKERFILE PARA DWINTECH CLOUD =====
# Imagen optimizada con Nginx Alpine

FROM nginx:1.25-alpine

# Metadatos del contenedor
LABEL maintainer="Edwin Ramos <contacto@dwintech.cloud>"
LABEL description="DwinTech Cloud - Sitio web oficial"
LABEL version="1.0.0"

# Instalar herramientas útiles
RUN apk add --no-cache \
    curl \
    tzdata \
    tini

# Configurar timezone para El Salvador
ENV TZ=America/El_Salvador
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

# Remover configuración default de Nginx
RUN rm /etc/nginx/conf.d/default.conf /etc/nginx/nginx.conf

# Copiar configuración personalizada de Nginx
COPY docker/nginx/nginx.conf /etc/nginx/nginx.conf

# Copiar archivos del sitio web
COPY src/index.html /usr/share/nginx/html/
COPY src/css/ /usr/share/nginx/html/css/
COPY src/js/ /usr/share/nginx/html/js/
COPY src/assets/ /usr/share/nginx/html/assets/

# Crear robots.txt
RUN echo "User-agent: *" > /usr/share/nginx/html/robots.txt && \
    echo "Allow: /" >> /usr/share/nginx/html/robots.txt && \
    echo "" >> /usr/share/nginx/html/robots.txt && \
    echo "Sitemap: https://dwintech.cloud/sitemap.xml" >> /usr/share/nginx/html/robots.txt

# Crear sitemap.xml básico
RUN echo '<?xml version="1.0" encoding="UTF-8"?>' > /usr/share/nginx/html/sitemap.xml && \
    echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' >> /usr/share/nginx/html/sitemap.xml && \
    echo '  <url>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '    <loc>https://dwintech.cloud/</loc>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '    <lastmod>'$(date +%Y-%m-%d)'</lastmod>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '    <changefreq>weekly</changefreq>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '    <priority>1.0</priority>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '  </url>' >> /usr/share/nginx/html/sitemap.xml && \
    echo '</urlset>' >> /usr/share/nginx/html/sitemap.xml

# Crear directorio para logs
RUN mkdir -p /var/log/nginx && \
    chown -R nginx:nginx /var/log/nginx

# Configurar permisos apropiados
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chown -R nginx:nginx /var/cache/nginx && \
    chmod -R 755 /usr/share/nginx/html

# Crear script de health check
RUN echo '#!/bin/sh' > /usr/local/bin/healthcheck.sh && \
    echo 'curl -f http://localhost/health || exit 1' >> /usr/local/bin/healthcheck.sh && \
    chmod +x /usr/local/bin/healthcheck.sh

# Configurar health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD ["/usr/local/bin/healthcheck.sh"]

# Exponer puerto 80
EXPOSE 80

# Usar tini como init system (mejor manejo de señales)
ENTRYPOINT ["/sbin/tini", "--"]

# Comando principal para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]