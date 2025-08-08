# Smart Shopper

Smart Shopper es una aplicación de lista de compras inteligente creada con Next.js y potenciada por IA. Te ayuda a organizar tus compras, hacer un seguimiento de tus gastos y descubrir productos similares.

## ✨ Características

- **Gestión de productos intuitiva**: Añade, edita, completa y elimina productos de tu lista fácilmente.
- **Categorización inteligente**: Los productos se categorizan automáticamente usando IA, con una lista predefinida de artículos comunes para mayor velocidad.
- **Sugerencias con IA**: Obtén sugerencias de productos similares o marcas alternativas.
- **Cálculo de costos**: Realiza un seguimiento del costo total de los productos marcados como comprados.
- **Seguimiento de estado**: Marca los productos como 'comprados' para saber qué te falta.
- **Gráfico de gastos**: Visualiza tus gastos por categoría con un gráfico dinámico.
- **Almacenamiento local**: Tu lista de compras se guarda en tu navegador, por lo que no perderás tus datos.

## 🚀 Stack tecnológico

- **Framework**: [Next.js](https://nextjs.org/)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [ShadCN UI](https://ui.shadcn.com/)
- **Funcionalidad IA**: [Google AI & Genkit](https://firebase.google.com/docs/genkit)
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/)

## 🏁 Cómo empezar

Sigue estos pasos para ejecutar el proyecto en tu máquina local.

### Prerrequisitos

Asegúrate de tener [Node.js](https://nodejs.org/) (versión 18 o superior) instalado en tu sistema.

### Instalación

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/smart-shopper.git
    cd smart-shopper
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Configura las variables de entorno:**
    Crea un archivo llamado `.env` en la raíz del proyecto y añade tu clave de API de Google AI:
    ```
    GEMINI_API_KEY=TU_API_KEY_AQUI
    ```

### Ejecutar la aplicación

Una vez que hayas instalado las dependencias, puedes iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:9002](http://localhost:9002) en tu navegador para ver la aplicación en acción.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar la aplicación, por favor abre un *issue* para discutir lo que te gustaría cambiar.

---

_Este proyecto fue creado con la ayuda de un asistente de IA en Firebase Studio._
