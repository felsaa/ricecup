export const unit02 = {
  id: 'u2',
  number: 'UNIDAD 2',
  title: 'Fundamentos de Redes',
  subtitle: 'Checkpoint: Redes Base · Cisco CCNA (200-301)',
  color: 'from-cyan-600 to-blue-700',
  accent: 'cyan',
  mentorId: 'mateo',
  lessons: [
    {
      id: 'u2-l1',
      type: 'lesson',
      title: 'IP, Máscara y Gateway',
      offset: 'center',
      xp: 25,
      learn: {
        heading: 'Dirección, barrio y puerta de salida',
        body: 'La IP identifica a tu equipo (ej. 192.168.1.50). La máscara de subred (/24 o 255.255.255.0) le dice qué direcciones pertenecen a su misma red local. Si el destino está fuera, envía el paquete al Gateway por defecto (normalmente tu router).',
        example: 'IP: 192.168.1.50/24  →  Red local: 192.168.1.0–255  →  Gateway: 192.168.1.1',
      },
      quiz: {
        question: 'Si tu PC tiene IP local y máscara correctas, pero no tiene Gateway configurado, ¿qué ocurre?',
        options: [
          'Puedes comunicarte con equipos de tu red local, pero no salir a Internet.',
          'No puedes ni hacer ping a tu propio equipo.',
          'El router te asigna una IP pública automáticamente.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u2-l2',
      type: 'lesson',
      title: 'DHCP y NAT',
      offset: 'left',
      xp: 25,
      learn: {
        heading: 'Cómo todos tienen IP sin configurarla a mano',
        body: 'DHCP entrega automáticamente IP, máscara, gateway y DNS a cada dispositivo que se conecta a la red. NAT (Network Address Translation) permite que todos tus equipos privados salgan a Internet compartiendo una sola IP pública.',
        example: 'Laptop (192.168.1.15)  →  Router NAT  →  IP Pública única en Internet',
      },
      quiz: {
        question: '¿Qué servicio es responsable de que tu teléfono reciba una IP automáticamente al conectarse al Wi-Fi?',
        options: ['DNS', 'DHCP', 'SSH'],
        correct: 1,
      },
    },
    {
      id: 'u2-l3',
      type: 'lesson',
      title: 'DNS: La agenda de Internet',
      offset: 'right',
      xp: 30,
      learn: {
        heading: 'Nombres para humanos, números para máquinas',
        body: 'Las máquinas se encuentran por IP, no por nombre. El DNS traduce "github.com" a su dirección IP real. Puedes probar si un DNS responde usando comandos como `dig` o `nslookup`.',
        example: 'dig +short github.com  →  devuelve la IP del servidor',
      },
      quiz: {
        question: 'Un usuario hace `ping 1.1.1.1` y responde sin pérdida, pero el navegador no carga ningún sitio web. ¿Dónde está la falla?',
        options: [
          'En la resolución DNS.',
          'En el cable Ethernet.',
          'En la fuente de poder del switch.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u2-l4',
      type: 'lesson',
      title: 'TCP vs UDP y Puertos',
      offset: 'left',
      xp: 30,
      learn: {
        heading: 'Entrega garantizada vs velocidad pura',
        body: 'TCP verifica que cada paquete llegue en orden y completo (ideal para web HTTPS/443, SSH/22, correo). UDP envía rápido sin confirmar llegada (ideal para DNS/53, streaming en vivo o juegos).',
        example: 'SSH → 22/TCP  |  HTTP → 80/TCP  |  HTTPS → 443/TCP  |  DNS → 53/UDP',
      },
      quiz: {
        question: '¿Qué protocolo y puerto se utilizan por defecto para una conexión remota segura por terminal en Linux?',
        options: ['UDP 53', 'TCP 22 (SSH)', 'TCP 80 (HTTP)'],
        correct: 1,
      },
    },
    {
      id: 'u2-chest',
      type: 'chest',
      title: 'Caso Real: La sucursal sin acceso',
      offset: 'center',
      xp: 65,
      learn: {
        heading: 'Desafío de Unidad 2',
        body: 'Tras un reinicio del router en una oficina, todos los PCs muestran conexión a la red local y pueden imprimir en la impresora de red, pero nadie logra abrir el ERP en la nube.',
        example: 'Pista: El ping a 8.8.8.8 responde en 12 ms.',
      },
      quiz: {
        question: '¿Cuál es el paso de diagnóstico más preciso?',
        options: [
          'Formatear los PCs de los usuarios.',
          'Probar resolución DNS (dig/nslookup) y verificar qué servidor DNS entregó el DHCP.',
          'Reiniciar la impresora de red.',
        ],
        correct: 1,
      },
    },
  ],
};
