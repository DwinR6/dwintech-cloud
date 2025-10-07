# 🚀 Guía Completa de Despliegue - DwinTech Cloud

Esta guía te llevará paso a paso para desplegar tu sitio web en tu VPS usando Docker + Nginx.

## 📋 Arquitectura del Despliegue

```
Internet → Nginx Global (VPS) → Docker Container (Nginx + Sitio)
         (Puerto 443/80)        (Puerto 8080)
```

## 🔧 Requisitos del VPS

### Sistema Operativo Recomendado
- Ubuntu 22.04 LTS o CentOS 8+
- Mínimo 1GB RAM, 1 CPU
- 20GB de espacio en disco

### Software Necesario
```bash
# Actualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
sudo usermod -aG docker $USER

# Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Instalar Nginx (para reverse proxy)
sudo apt install nginx -y

# Instalar Certbot (para SSL)
sudo apt install certbot python3-certbot-nginx -y
```

## 📁 Preparación de Archivos

### 1. Subir Código al VPS
```bash
# Opción 1: Git (recomendado)
git clone https://github.com/tu-usuario/dwintech-cloud.git
cd dwintech-cloud

# Opción 2: SCP
scp -r ./dwintech-cloud/ usuario@tu-vps:/home/usuario/

# Opción 3: rsync
rsync -avz ./dwintech-cloud/ usuario@tu-vps:/home/usuario/dwintech-cloud/
```

### 2. Configurar Permisos
```bash
chmod +x deployment/deploy.sh
chmod 644 docker/*.conf
chmod 644 docker/*.yml
```

## 🐳 Despliegue con Docker

### Método 1: Script Automático (Recomendado)
```bash
cd deployment
./deploy.sh
```

### Método 2: Manual
```bash
# Ir al directorio docker
cd docker

# Construir imagen
docker-compose build

# Iniciar servicios
docker-compose up -d

# Verificar estado
docker-compose ps
```

## 🌐 Configuración del Reverse Proxy

### 1. Configurar Nginx Global
```bash
# Copiar configuración
sudo cp deployment/vps-nginx.conf /etc/nginx/sites-available/dwintech.cloud

# Activar sitio
sudo ln -s /etc/nginx/sites-available/dwintech.cloud /etc/nginx/sites-enabled/

# Remover sitio default si existe
sudo rm -f /etc/nginx/sites-enabled/default

# Verificar configuración
sudo nginx -t

# Recargar Nginx
sudo systemctl reload nginx
```

### 2. Configuración DNS
En tu proveedor de DNS (Cloudflare, GoDaddy, etc.):
```
Tipo: A
Nombre: @
Valor: IP_DE_TU_VPS

Tipo: A  
Nombre: www
Valor: IP_DE_TU_VPS
```

### 3. Obtener Certificado SSL
```bash
# Usar Certbot para SSL automático
sudo certbot --nginx -d dwintech.cloud -d www.dwintech.cloud

# Verificar renovación automática
sudo systemctl status certbot.timer
```

## 🔒 Configuración de Seguridad

### 1. Firewall
```bash
# UFW (Ubuntu)
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443

# iptables (alternativo)
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
```

### 2. Configuración SSH
```bash
# Crear clave SSH (en tu máquina local)
ssh-keygen -t rsa -b 4096 -C "tu-email@ejemplo.com"

# Copiar clave al VPS
ssh-copy-id usuario@tu-vps

# Deshabilitar login con password (opcional)
sudo nano /etc/ssh/sshd_config
# Cambiar: PasswordAuthentication no
sudo systemctl restart ssh
```

### 3. Fail2Ban (Protección adicional)
```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## 📊 Monitoreo y Mantenimiento

### 1. Verificar Estado de Servicios
```bash
# Estado de Docker (desde directorio docker/)
cd docker
docker-compose ps

# Logs del contenedor
docker-compose logs -f

# Estado de Nginx
sudo systemctl status nginx

# Logs de Nginx
sudo tail -f /var/log/nginx/dwintech.cloud.access.log
```

### 2. Comandos de Mantenimiento
```bash
# Reiniciar servicios (desde directorio docker/)
cd docker
docker-compose restart

# Actualizar sitio (después de cambios)
git pull
cd docker
docker-compose build --no-cache
docker-compose up -d

# Limpiar recursos Docker
docker system prune -f

# Backup de logs
tar -czf logs-backup-$(date +%Y%m%d).tar.gz logs/
```

### 3. Monitoreo de Recursos
```bash
# Ver uso de recursos
htop
df -h
docker stats

# Configurar logrotate para logs
sudo nano /etc/logrotate.d/nginx
```

## 🔄 Actualizaciones Automáticas

### Script de Actualización
```bash
#!/bin/bash
# update-site.sh

cd /home/usuario/dwintech-cloud
git pull origin main
cd docker
docker-compose build --no-cache
docker-compose up -d
docker system prune -f
```

### Cron Job para Actualizaciones
```bash
# Editar crontab
crontab -e

# Agregar línea para actualización diaria a las 3 AM
0 3 * * * /home/usuario/dwintech-cloud/update-site.sh
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Sitio no accesible
```bash
# Verificar servicios
sudo systemctl status nginx
cd docker && docker-compose ps

# Verificar puertos
sudo netstat -tlnp | grep :80
sudo netstat -tlnp | grep :8080
```

#### 2. Error 502 Bad Gateway
```bash
# Verificar que el contenedor esté corriendo
cd docker && docker-compose logs

# Verificar conectividad
curl http://localhost:8080/health
```

#### 3. SSL no funciona
```bash
# Renovar certificados
sudo certbot renew --dry-run

# Verificar configuración SSL
sudo nginx -t
```

#### 4. Alto uso de recursos
```bash
# Verificar contenedores
docker stats

# Optimizar Nginx
sudo nano /etc/nginx/nginx.conf
# Ajustar worker_processes y worker_connections
```

## 📈 Optimizaciones Adicionales

### 1. CDN (Opcional)
- Configurar Cloudflare para cache adicional
- Habilitar Brotli compression
- Configurar cache rules

### 2. Backup Automatizado
```bash
#!/bin/bash
# backup.sh

# Backup de archivos
tar -czf /backup/dwintech-$(date +%Y%m%d).tar.gz /home/usuario/dwintech-cloud

# Backup de configuración Nginx
cp /etc/nginx/sites-available/dwintech.cloud /backup/nginx-config-$(date +%Y%m%d).conf

# Limpiar backups antiguos (mantener 7 días)
find /backup -name "dwintech-*.tar.gz" -mtime +7 -delete
```

### 3. Monitoreo Avanzado
- Configurar Prometheus + Grafana
- Alertas por email/WhatsApp
- Monitoreo de uptime externo

## 📞 Soporte

Si tienes problemas durante el despliegue:

1. **Verifica logs**: `docker-compose logs` y `/var/log/nginx/`
2. **Revisa configuración**: `sudo nginx -t`
3. **Consulta documentación**: Este README y comentarios en archivos
4. **Contacto**: contacto@dwintech.cloud

## ✅ Checklist Final

- [ ] VPS configurado con Docker y Nginx
- [ ] DNS apuntando al VPS
- [ ] Código subido y contenedor corriendo
- [ ] Reverse proxy configurado
- [ ] SSL instalado y funcionando
- [ ] Firewall configurado
- [ ] Backups automatizados
- [ ] Monitoreo básico funcionando

¡Tu sitio web estará disponible en https://dwintech.cloud! 🎉