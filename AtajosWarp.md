¡Excelente! Warp para Windows ya está disponible (recientemente salió de fase beta) y, aunque la mayoría de las funciones son idénticas, la tecla principal cambia de **`Cmd`** (Mac) a **`Ctrl`** (Windows) y de **`Opt`** a **`Alt`**.

Aquí tienes la guía actualizada para **Warp en Windows**:

### 1. Edición de Comandos (Como un editor de texto)
Warp en Windows se siente muy natural porque usa los atajos estándar de edición:
*   **`Ctrl + A`**: Seleccionar todo el comando actual.
*   **`Home` / `End`**: Ir al inicio o al final de la línea.
*   **`Ctrl + Flecha Izquierda / Derecha`**: Moverse palabra por palabra.
*   **`Ctrl + Backspace`**: Borrar una palabra hacia atrás.
*   **`Ctrl + Shift + Backspace`**: Borrar toda la línea de comandos.
*   **`Ctrl + /`**: Comentar o descomentar la línea.

### 2. Navegación por Bloques (Blocks)
Warp separa cada ejecución en bloques. Esto es vital para no tener que "scrollear" infinitamente:
*   **`Ctrl + Flecha Arriba / Abajo`**: Navegar entre los bloques anteriores y el actual.
*   **`Ctrl + Shift + C`**: Copia el **output** (la respuesta) del bloque que tengas seleccionado.
*   **`Ctrl + Shift + S`**: Compartir el bloque (crea un enlace permanente en la nube de Warp).
*   **`Enter` (con bloque seleccionado)**: Expande el bloque para verlo mejor.

### 3. Inteligencia Artificial y Búsqueda
*   **`#` (Escribir el símbolo de almohadilla)**: Activa el **AI Command Search**. Puedes escribir "como ver procesos que usan el puerto 80" y te dará el comando.
*   **`Ctrl + R`**: Historial de comandos (Search History). Es mucho más visual que el `history` clásico.
*   **`Ctrl + P`**: Paleta de comandos de Warp (Command Palette). Si no recuerdas un atajo, búscalo aquí.
*   **`Ctrl + F`**: Buscar texto dentro de los bloques de la terminal.

### 4. Paneles (Panes) y Pestañas (Tabs)
Para los que hacen multitasking:
*   **`Ctrl + T`**: Nueva pestaña.
*   **`Ctrl + W`**: Cerrar pestaña o panel actual.
*   **`Ctrl + D`**: Dividir pantalla verticalmente.
*   **`Ctrl + Shift + D`**: Dividir pantalla horizontalmente.
*   **`Ctrl + Tab`**: Siguiente pestaña.
*   **`Ctrl + Shift + Tab`**: Pestaña anterior.
*   **`Alt + Flechas`**: Moverse entre los paneles divididos (arriba, abajo, izq, der).
*   **`Ctrl + Shift + Enter`**: Maximizar el panel seleccionado (para enfocarte solo en uno).

### 5. Warp Drive y Workflows
Warp Drive es donde guardas tus comandos más usados:
*   **`Ctrl + Shift + G`**: Abrir/Cerrar el panel de **Warp Drive**.
*   **`Ctrl + Shift + R`**: Buscar y ejecutar un **Workflow** (comandos guardados con parámetros).

### 6. Atajos del Sistema
*   **`Ctrl + ,`**: Abrir la configuración (Settings).
*   **`Ctrl + L`**: Limpiar la vista (equivalente al comando `clear`, pero mantiene los bloques accesibles arriba).
*   **`Alt + Shift + I`**: Abrir el chat lateral de IA (Warp AI) para hacer preguntas largas de programación o errores.

---

### Un detalle importante en Windows:
Si usas **WSL** (Windows Subsystem for Linux) dentro de Warp, estos atajos seguirán funcionando igual, ya que Warp actúa como la capa superior ("wrapper") de la terminal.

**Tip extra:** Si sientes que algún atajo choca con otro programa, puedes ir a **Settings > Keyboard Shortcuts** y remapearlos. Warp es extremadamente flexible en esto.