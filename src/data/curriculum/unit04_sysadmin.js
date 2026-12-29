export const unit04 = {
  id: 'u4',
  number: 'UNIDAD 4',
  title: 'Administración de Sistemas',
  subtitle: 'Checkpoint: SysAdmin · Virtualización, Backups y Contenedores',
  color: 'from-amber-600 to-orange-700',
  accent: 'amber',
  mentorId: 'sofia',
  lessons: [
    {
      id: 'u4-l1',
      type: 'lesson',
      title: 'Virtualización vs Contenedores',
      offset: 'center',
      xp: 30,
      learn: {
        heading: 'Aislar servicios sin desperdiciar hardware',
        body: 'Una Máquina Virtual (VM, como en Proxmox/KVM) emula hardware completo y corre su propio kernel; ofrece aislamiento total. Un contenedor (Docker/Podman o LXC) comparte el kernel del host, arranca en milisegundos y usa muchísima menos RAM.',
        example: 'Proxmox VE: VM para sistemas aislados (OPNsense, Windows) | LXC/Docker para servicios ligeros (Nginx, Prometheus).',
      },
      quiz: {
        question: '¿Cuál es la principal ventaja de un contenedor (Docker/LXC) frente a una VM tradicional?',
        options: [
          'Comparte el kernel del host, por lo que es más ligero y arranca en segundos.',
          'Permite correr un kernel de Windows sobre un host Linux sin emulación.',
          'No necesita disco ni RAM para ejecutarse.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u4-l2',
      type: 'lesson',
      title: 'La regla de respaldo 3-2-1',
      offset: 'left',
      xp: 30,
      learn: {
        heading: 'Un RAID no es un backup',
        body: 'La regla 3-2-1 dicta: 3 copias de tus datos (la original + 2 respaldos), en 2 medios/discos distintos, y 1 copia fuera del sitio físico (off-site, ej. Backblaze B2 con Restic o un disco remoto). Si borras un archivo por error, un RAID replica el borrado al instante.',
        example: 'Local NVMe (1) → BorgBackup HDD externo/mirror (2) → Backblaze B2 cifrado (3, off-site).',
      },
      quiz: {
        question: '¿Por qué un arreglo RAID 1 (espejo) NO reemplaza a una estrategia de backups?',
        options: [
          'Porque el RAID 1 es más lento que un pendrive.',
          'Porque si borras un archivo o entra ransomware, ambos discos replican el daño al instante.',
          'Porque solo funciona con archivos de texto.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u4-l3',
      type: 'lesson',
      title: 'Reverse Proxy y TLS',
      offset: 'right',
      xp: 35,
      learn: {
        heading: 'Un solo portero para todos tus servicios',
        body: 'Un Reverse Proxy (Nginx, Caddy, Traefik) recibe todo el tráfico web en los puertos 80/443, gestiona los certificados HTTPS (TLS) en un solo lugar y redirige cada dominio al contenedor o puerto interno correspondiente.',
        example: 'app.ejemplo.com → Proxy inverso (443) → contenedor interno (127.0.0.1:8080)',
      },
      quiz: {
        question: '¿Qué beneficio directo te da poner un Reverse Proxy delante de tus servicios internos?',
        options: [
          'Aumenta el tamaño físico del disco duro.',
          'Centraliza los certificados HTTPS y evita exponer puertos internos directamente a Internet.',
          'Elimina la necesidad de tener DNS.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u4-chest',
      type: 'chest',
      title: 'Caso Real: Contenedor en CrashLoop',
      offset: 'center',
      xp: 75,
      learn: {
        heading: 'Desafío de Unidad 4',
        body: 'Actualizaste un servicio en Docker Compose y ahora el contenedor se reinicia en bucle infinito cada 5 segundos. La web devuelve error 502 Bad Gateway a través de Nginx.',
        example: 'Pista: El 502 significa que el Proxy inverso no recibe respuesta del servicio de atrás.',
      },
      quiz: {
        question: '¿Qué comando ejecutas primero para encontrar la causa real del reinicio?',
        options: [
          'docker system prune -a (borrar todo).',
          'docker logs --tail 100 <nombre_contenedor> para leer el error antes de que muera.',
          'Reiniciar el router de la oficina.',
        ],
        correct: 1,
      },
    },
  ],
};
