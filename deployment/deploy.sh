#!/bin/bash

# ===== SCRIPT DE DESPLIEGUE PARA DWINTECH CLOUD =====
# Automatiza el proceso de construcción y despliegue

set -e  # Salir si hay errores

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para logging
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

success() {
    echo -e "${GREEN}✅ $1${NC}"
}

warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

error() {
    echo -e "${RED}❌ $1${NC}"
    exit 1
}

# Banner
echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                    DWINTECH CLOUD DEPLOY                    ║"
echo "║                 Automated Deployment Script                 ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Variables
CONTAINER_NAME="dwintech-cloud"
IMAGE_NAME="dwintech-cloud:latest"
PORT="8080"
ENV="${1:-production}"

log "Iniciando despliegue en modo: $ENV"

# Verificar que Docker esté disponible
if ! command -v docker &> /dev/null; then
    error "Docker no está instalado o no está en el PATH"
fi

if ! command -v docker-compose &> /dev/null; then
    error "Docker Compose no está instalado o no está en el PATH"
fi

# Verificar que Docker esté corriendo
if ! docker info &> /dev/null; then
    error "Docker no está corriendo. Inicia Docker y vuelve a intentar."
fi

log "Docker verificado correctamente"

# Crear directorio de logs si no existe
mkdir -p ../logs
success "Directorio de logs creado/verificado"

# Detener contenedor existente si está corriendo
if docker ps -q -f name=$CONTAINER_NAME | grep -q .; then
    log "Deteniendo contenedor existente..."
    cd ../docker
    docker-compose down
    cd ../deployment
    success "Contenedor anterior detenido"
fi

# Limpiar imágenes antiguas (opcional)
read -p "¿Quieres limpiar imágenes Docker antiguas? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    log "Limpiando imágenes antiguas..."
    docker image prune -f
    success "Imágenes antiguas eliminadas"
fi

# Cambiar al directorio docker para ejecutar docker-compose
cd ../docker

# Construir nueva imagen
log "Construyendo imagen Docker..."
docker-compose build --no-cache
success "Imagen construida exitosamente"

# Iniciar servicios
log "Iniciando servicios..."
docker-compose up -d
success "Servicios iniciados"

# Esperar a que el servicio esté listo
log "Esperando a que el servicio esté disponible..."
for i in {1..30}; do
    if curl -f http://localhost:$PORT/health &> /dev/null; then
        success "Servicio disponible en http://localhost:$PORT"
        break
    fi
    
    if [ $i -eq 30 ]; then
        error "El servicio no respondió después de 30 intentos"
    fi
    
    sleep 2
    echo -n "."
done
echo

# Mostrar estado de los contenedores
log "Estado de los contenedores:"
docker-compose ps

# Mostrar logs recientes
log "Logs recientes:"
docker-compose logs --tail=20 dwintech-web

# Información del despliegue
echo -e "\n${GREEN}🚀 ¡DESPLIEGUE COMPLETADO EXITOSAMENTE!${NC}\n"
echo "📋 Información del despliegue:"
echo "   • URL Local: http://localhost:$PORT"
echo "   • Contenedor: $CONTAINER_NAME"
echo "   • Imagen: $IMAGE_NAME"
echo "   • Logs: ../logs/"
echo ""
echo "🔧 Comandos útiles:"
echo "   • Ver logs en vivo: cd ../docker && docker-compose logs -f"
echo "   • Reiniciar: cd ../docker && docker-compose restart"
echo "   • Detener: cd ../docker && docker-compose down"
echo "   • Ver estado: cd ../docker && docker-compose ps"
echo ""

# Verificación final opcional
read -p "¿Quieres abrir el sitio en el navegador? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:$PORT
    elif command -v open &> /dev/null; then
        open http://localhost:$PORT
    else
        log "No se pudo abrir el navegador automáticamente"
        log "Visita: http://localhost:$PORT"
    fi
fi

success "Script de despliegue completado"

# Regresar al directorio de deployment
cd ../deployment