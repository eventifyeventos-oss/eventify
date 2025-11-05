# Contribuir a Eventify

¡Gracias por tu interés en contribuir a Eventify! Este documento te guiará a través del proceso de contribución.

## 🚀 Configuración del Entorno de Desarrollo

1. **Fork** el repositorio
2. **Clona** tu fork localmente:

   ```bash
   git clone https://github.com/TU_USUARIO/Eventify.git
   cd Eventify
   ```

3. **Instala las dependencias**:

   ```bash
   pnpm install
   ```

4. **Crea una rama** para tu feature:

   ```bash
   git checkout -b feature/tu-nueva-feature
   ```

## 📝 Estándares de Código

### Estilo de Código

- Usamos **Prettier** para formateo automático
- Usamos **ESLint** para mantener calidad de código
- Seguimos las convenciones de **TypeScript estricto**

### Commits

Usamos **Conventional Commits**:

```text
type(scope): description

feat(components): add new magnetic button effect
fix(hero): resolve particle system performance issue
docs(readme): update installation instructions
style(ui): improve button hover animations
```

### Tipos de commit

- `feat`: Nueva funcionalidad
- `fix`: Corrección de bugs
- `docs`: Documentación
- `style`: Cambios de estilo/formato
- `refactor`: Refactorización de código
- `test`: Agregar o actualizar tests
- `chore`: Tareas de mantenimiento

## 🧪 Testing

Antes de enviar tu PR:

```bash
# Verificar tipos de TypeScript
pnpm type-check

# Ejecutar linting
pnpm lint

# Formatear código
pnpm format

# Construir el proyecto
pnpm build
```

## 📋 Proceso de Pull Request

1. **Actualiza tu fork** con los últimos cambios:

   ```bash
   git checkout main
   git pull upstream main
   ```

2. **Rebase tu rama** si es necesario:

   ```bash
   git checkout feature/tu-nueva-feature
   git rebase main
   ```

3. **Push tu rama**:

   ```bash
   git push origin feature/tu-nueva-feature
   ```

4. **Crea un Pull Request** con:
   - Título descriptivo
   - Descripción detallada de los cambios
   - Screenshots si aplica
   - Referencias a issues relacionados

## 🐛 Reportar Bugs

Al reportar un bug, incluye:

- **Descripción clara** del problema
- **Pasos para reproducir** el error
- **Comportamiento esperado** vs **actual**
- **Screenshots** si es visual
- **Información del entorno** (OS, navegador, versión)

## 💡 Sugerir Features

Para nuevas funcionalidades:

- **Describe el problema** que resuelve
- **Propón una solución** detallada
- **Considera alternativas** si las hay
- **Incluye mockups** si es UI/UX

## 📁 Estructura de Archivos

```text
components/
├── ui/           # Componentes base reutilizables
├── layout/       # Header, Footer, Navigation
├── sections/     # Secciones de página específicas
├── effects/      # Animaciones y efectos
└── brand/        # Elementos de marca (logos, etc.)
```

### Convenciones de Naming

- **Componentes**: PascalCase (`HeroSection.tsx`)
- **Archivos**: kebab-case (`hero-section.tsx`)
- **Variables**: camelCase (`isLoading`)
- **Constantes**: UPPER_SNAKE_CASE (`API_URL`)

## 🎨 Guía de Diseño

### Colores de Marca

```css
--night: #0a0a0a --yinmn-blue: #415a77 --oxford-blue: #1b263b --gold: #d4ae2f
  --isabelline: #f2efea;
```

### Espaciado

- Usa las clases de Tailwind CSS para consistencia
- Sigue el sistema de espaciado de 4px base

### Tipografía

- **Principal**: Montserrat (300-900)
- **Idioma**: Español (es-CO)

## 🔧 Herramientas Recomendadas

### VS Code Extensions

- Prettier - Code formatter
- ESLint
- Tailwind CSS IntelliSense
- TypeScript Hero
- Auto Rename Tag

### Configuración de VS Code

El proyecto incluye configuración automática en `.vscode/settings.json`

## 🤝 Código de Conducta

- **Sé respetuoso** y profesional
- **Colabora constructivamente**
- **Acepta feedback** con mente abierta
- **Ayuda a otros** desarrolladores

## 📞 Contacto

¿Tienes preguntas? Contacta al equipo:

- **Issues**: [GitHub Issues](https://github.com/osozzz/Eventify/issues)
- **Discusiones**: [GitHub Discussions](https://github.com/osozzz/Eventify/discussions)

---

¡Gracias por contribuir a hacer de Eventify una mejor plataforma! 🎉
