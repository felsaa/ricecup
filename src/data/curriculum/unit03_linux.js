export const unit03 = {
  id: 'u3',
  number: 'UNIDAD 3',
  title: 'Linux & Terminal',
  subtitle: 'Checkpoint: Administración Base · LFCS / LPIC-1',
  color: 'from-violet-600 to-purple-700',
  accent: 'violet',
  mentorId: 'sofia',
  lessons: [
    {
      id: 'u3-l1',
      type: 'lesson',
      title: 'Estructura de directorios (FHS)',
      offset: 'center',
      xp: 25,
      learn: {
        heading: 'Dónde vive cada cosa en Linux',
        body: 'No hay letras C: ni D:. Todo cuelga de la raíz `/`. Las configuraciones del sistema viven en `/etc`, los logs en `/var/log`, los archivos de usuario en `/home` y los dispositivos físicos se exponen en `/dev`.',
        example: '/etc/ssh/sshd_config  →  Configuración del servidor SSH',
      },
      quiz: {
        question: '¿En qué directorio buscarías los archivos de configuración global de los servicios del sistema?',
        options: ['/etc', '/home', '/tmp'],
        correct: 0,
      },
    },
    {
      id: 'u3-l2',
      type: 'lesson',
      title: 'Permisos rwx y propietarios',
      offset: 'left',
      xp: 30,
      learn: {
        heading: 'Quién puede leer, escribir o ejecutar',
        body: 'Cada archivo tiene dueño (u), grupo (g) y otros (o). Los permisos son lectura `r` (4), escritura `w` (2) y ejecución `x` (1). Un `chmod 755` da control total al dueño (`rwx`) y lectura/ejecución al resto (`r-x`).',
        example: 'chmod +x script.sh   |   chown usuario:grupo archivo.txt',
      },
      quiz: {
        question: 'Creaste un script en Bash (`backup.sh`), pero al ejecutarlo Linux dice "Permission denied". ¿Qué comando lo soluciona?',
        options: [
          'rm backup.sh',
          'chmod +x backup.sh',
          'cat backup.sh',
        ],
        correct: 1,
      },
    },
    {
      id: 'u3-l3',
      type: 'lesson',
      title: 'systemd y journalctl',
      offset: 'right',
      xp: 30,
      learn: {
        heading: 'Controlar servicios y leer la verdad en los logs',
        body: 'En la mayoría de distros Linux modernas, `systemd` gestiona los servicios en segundo plano. Con `systemctl` los inicias/detienes y con `journalctl` lees sus registros antes de adivinar por qué fallaron.',
        example: 'systemctl status nginx   |   journalctl -u nginx -n 50',
      },
      quiz: {
        question: 'Un servicio web dejó de responder en tu servidor Linux. ¿Qué haces primero?',
        options: [
          'Revisar el estado y los logs con `systemctl status` y `journalctl`.',
          'Reinstalar todo el sistema operativo.',
          'Reiniciar el servidor 3 veces seguidas.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u3-l4',
      type: 'lesson',
      title: 'Pipes y filtrado de texto',
      offset: 'left',
      xp: 35,
      learn: {
        heading: 'Encadenar herramientas pequeñas',
        body: 'La filosofía Unix une comandos simples con el pipe `|`: la salida de uno se convierte en la entrada del siguiente. Por ejemplo, leer un log y filtrar solo las líneas que digan "ERROR" usando `grep`.',
        example: 'journalctl -u ssh | grep -i "failed"',
      },
      quiz: {
        question: '¿Qué hace el símbolo `|` (pipe) en la terminal de Linux?',
        options: [
          'Borra el archivo anterior.',
          'Envía la salida del comando de la izquierda como entrada al de la derecha.',
          'Ejecuta el comando como administrador (root).',
        ],
        correct: 1,
      },
    },
    {
      id: 'u3-chest',
      type: 'chest',
      title: 'Caso Real: Acceso SSH bloqueado',
      offset: 'center',
      xp: 70,
      learn: {
        heading: 'Desafío de Unidad 3',
        body: 'Configuraste una clave SSH en un servidor nuevo, pero el servidor la rechaza silenciosamente y te vuelve a pedir contraseña. Los permisos de tu carpeta `~/.ssh` quedaron demasiado abiertos (`777`).',
        example: 'SSH exige permisos estrictos por seguridad (700 para carpeta, 600 para clave privada).',
      },
      quiz: {
        question: '¿Qué combinación de permisos corrige el rechazo de tu clave SSH?',
        options: [
          'chmod 777 ~/.ssh',
          'chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519',
          'Borrar el archivo known_hosts.',
        ],
        correct: 1,
      },
    },
  ],
};
