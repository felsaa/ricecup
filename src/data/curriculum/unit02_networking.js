export const unit02 = {
  id: 'u2',
  number: 'UNIDAD 2',
  title: 'CompTIA A+ Core 1: Networking (2.0) [2X]',
  subtitle: 'Puertos, Wi-Fi, DNS/DMARC, VLAN, PoE y Herramientas (23% del examen)',
  color: 'from-cyan-600 to-blue-700',
  accent: 'cyan',
  mentorId: 'mateo',
  lessons: [
    // ─────────────────────────────────────────────
    // 2.1 PUERTOS Y PROTOCOLOS TCP/UDP
    // ─────────────────────────────────────────────
    {
      id: 'c1-2.1-ports',
      objectiveCode: '2.1',
      type: 'lesson',
      title: 'Puertos Críticos y TCP vs UDP',
      offset: 'center',
      xp: 70,
      learnSlides: [
        {
          heading: 'TCP vs UDP (Orientado a conexión vs Best-effort)',
          body: 'TCP realiza el three-way handshake (SYN, SYN-ACK, ACK), garantiza entrega en orden, retransmisión y control de flujo (ej. HTTPS, SSH, SMB, RDP). UDP envía datagramas sin confirmar llegada ni orden (mínimo overhead, ideal para DNS, DHCP, streaming, VoIP y SNMP).',
          table: [
            ['Puerto', 'Proto', 'Servicio', 'Trampa típica de examen'],
            ['20 / 21', 'TCP', 'FTP (Datos / Control)', 'Sin cifrar; reemplazar por SFTP (22)'],
            ['22 / 23', 'TCP', 'SSH / Telnet', '22 cifrado; 23 texto plano (inseguro)'],
            ['25', 'TCP', 'SMTP', 'Envío de correo entre servidores'],
            ['53', 'TCP/UDP', 'DNS', 'UDP para consultas; TCP para zone transfers / >512B'],
            ['67 / 68', 'UDP', 'DHCP (Server / Client)', '67 recibe en servidor; 68 recibe en cliente'],
            ['80 / 443', 'TCP', 'HTTP / HTTPS', 'Web plana vs TLS'],
            ['110 / 143', 'TCP', 'POP3 / IMAP', '110 descarga local; 143 sincroniza en servidor'],
            ['137-139', 'TCP/UDP', 'NetBIOS / NetBT', 'Legacy Windows LAN'],
            ['389', 'TCP/UDP', 'LDAP', 'Consultas de directorio (Active Directory)'],
            ['445', 'TCP', 'SMB / CIFS', 'Carpetas compartidas Windows/Samba'],
            ['3389', 'TCP/UDP', 'RDP', 'Escritorio remoto Windows'],
          ],
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un firewall corporativo bloquea todo el tráfico saliente excepto los puertos estrictamente necesarios. Los usuarios pueden consultar páginas web por IP pero no por nombre de dominio, y las transferencias de zona DNS entre dos servidores fallan. ¿Qué puerto y protocolos debes habilitar?',
          options: [
            'Puerto 53 solo en UDP.',
            'Puerto 53 tanto en TCP como en UDP.',
            'Puerto 67/68 en UDP.',
            'Puerto 389 en TCP.',
          ],
          correct: 1,
          explanation: 'DNS usa UDP/53 para consultas normales rápidas, pero requiere TCP/53 para transferencias de zona (AXFR/IXFR) y respuestas que superan los 512 bytes (sin EDNS0).',
        },
        {
          kind: 'single',
          question: 'Debes migrar el acceso administrativo de un switch antiguo que actualmente permite conexiones por el puerto 23/TCP. ¿Qué protocolo reemplaza directamente esa función eliminando el riesgo de credenciales en texto plano?',
          options: ['RDP (3389)', 'SSH (22)', 'SFTP (20/21)', 'LDAP (389)'],
          correct: 1,
          explanation: 'Telnet (23/TCP) transmite credenciales en texto plano. SSH (22/TCP) proporciona acceso de terminal remota cifrado y es su reemplazo directo.',
        },
        {
          kind: 'multi',
          question: 'Selecciona los DOS puertos/protocolos utilizados específicamente para compartir archivos en red Windows y sincronizar correo en el servidor (sin borrarlo por defecto):',
          options: [
            '445/TCP (SMB/CIFS)',
            '110/TCP (POP3)',
            '143/TCP (IMAP)',
            '25/TCP (SMTP)',
          ],
          correct: [0, 2],
          explanation: 'SMB/CIFS opera sobre 445/TCP para compartir archivos/impresoras. IMAP (143/TCP) sincroniza correo en el servidor entre múltiples dispositivos. POP3 (110) suele descargar/eliminar localmente y SMTP (25) envía correo.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 2.2 TECNOLOGÍAS INALÁMBRICAS
    // ─────────────────────────────────────────────
    {
      id: 'c1-2.2-wireless',
      objectiveCode: '2.2',
      type: 'lesson',
      title: 'Wi-Fi (2.4/5/6 GHz), Canales y RFID/NFC',
      offset: 'left',
      xp: 65,
      learnSlides: [
        {
          heading: 'Bandas y canales no solapados',
          body: '2.4 GHz ofrece mayor alcance y penetración de muros, pero sufre alta congestión (microondas, Bluetooth, vecinos) y solo tiene 3 canales no solapados (1, 6 y 11 en 20 MHz). 5 GHz tiene menor alcance pero mucho mayor ancho de banda y múltiples canales no solapados. 6 GHz (Wi-Fi 6E / 7) añade espectro limpio con menor interferencia.',
          table: [
            ['Banda / Estándar', 'Alcance', 'Velocidad / Detalle'],
            ['2.4 GHz (802.11b/g/n)', 'Mayor', 'Canales 1, 6, 11 no solapados; alta interferencia'],
            ['5 GHz (802.11a/n/ac/ax)', 'Medio', 'Muchos canales, menos interferencia, ancho 40/80/160 MHz'],
            ['6 GHz (802.11ax/be)', 'Menor', 'Espectro ultra limpio (Wi-Fi 6E/7)'],
            ['NFC', '< 4 cm', 'Pagos móviles, emparejamiento rápido'],
            ['RFID', 'cm a metros', 'Inventario, tags pasivos/activos, acceso por tarjeta'],
          ],
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'En una oficina pequeña despliegas 3 puntos de acceso (APs) en la banda de 2.4 GHz para cubrir un piso abierto. ¿Qué combinación de canales evita el solapamiento e interferencia cocanal?',
          options: [
            'Canales 1, 2 y 3',
            'Canales 1, 5 y 9',
            'Canales 1, 6 y 11',
            'Canales 3, 7 y 11',
          ],
          correct: 2,
          explanation: 'En 2.4 GHz (ancho de 20 MHz), los únicos tres canales completamente no solapados son 1, 6 y 11. Cualquier otra combinación genera interferencia de canal adyacente.',
        },
        {
          kind: 'single',
          question: 'Un almacén necesita rastrear automáticamente 500 pallets al pasar por el portón de carga a 3 metros de distancia sin necesidad de baterías en cada etiqueta. ¿Qué tecnología es la indicada?',
          options: ['NFC', 'RFID pasivo', 'Bluetooth LE', '802.11ax (6 GHz)'],
          correct: 1,
          explanation: 'RFID pasivo permite leer etiquetas sin batería a varios metros mediante la energía de radiofrecuencia emitida por el lector. NFC está limitado a unos pocos centímetros.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 2.3 Y 2.4 ROLES DE RED, DNS Y SEGURIDAD CORREO
    // ─────────────────────────────────────────────
    {
      id: 'c1-2.4-dns-mail',
      objectiveCode: '2.3 / 2.4',
      type: 'lesson',
      title: 'Registros DNS, SPF/DKIM/DMARC y VLAN',
      offset: 'right',
      xp: 75,
      learnSlides: [
        {
          heading: 'Registros DNS y autenticación de correo',
          body: 'En CompTIA A+ es obligatorio diferenciar qué registro DNS resuelve IPv4, IPv6, alias y correo, además de cómo se evita la suplantación (spoofing) de dominios.',
          table: [
            ['Registro / Control', 'Función exacta'],
            ['A / AAAA', 'Nombre → IPv4 (A)  |  Nombre → IPv6 (AAAA)'],
            ['CNAME', 'Alias de un dominio hacia otro nombre canónico'],
            ['MX', 'Indica qué servidor recibe el correo (usa prioridad numérica)'],
            ['TXT', 'Texto arbitrario: verificación de dominio, SPF, DKIM, DMARC'],
            ['SPF (Sender Policy Framework)', 'Lista de IPs autorizadas para enviar correo en nombre del dominio'],
            ['DKIM', 'Firma criptográfica en el encabezado del correo'],
            ['DMARC', 'Política (none/quarantine/reject) si fallan SPF/DKIM + reportes'],
          ],
        },
        {
          heading: 'Roles de servidor, SCADA/IoT y DHCP',
          body: 'Un server DHCP gestiona scopes (rangos), leases (tiempo de concesión), exclusions (IPs excluidas del pool) y reservations (IP fija asignada por dirección MAC). Una VLAN segmenta tráfico en Capa 2 dentro de un switch gestionado. Los sistemas SCADA (control industrial) e IoT suelen ser legacy y deben aislarse en VLANs separadas.',
          example: 'Servidor web externo con dirección IP fija en red interna → Reserva DHCP por MAC o IP estática dentro de una exclusión.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una empresa descubre que atacantes están enviando correos falsificados suplantando su dominio (@empresa.com). Ya configuraron SPF y DKIM, pero los servidores receptores siguen entregando los correos sospechosos en la bandeja de entrada. ¿Qué falta configurar en DNS?',
          options: [
            'Un registro AAAA para el servidor de correo.',
            'Un registro TXT de DMARC con política quarantine o reject.',
            'Un registro CNAME apuntando al gateway local.',
            'Cambiar el puerto SMTP de 25 a 110.',
          ],
          correct: 1,
          explanation: 'SPF y DKIM validan origen y firma, pero DMARC es el mecanismo que indica al servidor receptor qué acción tomar (cuarentena o rechazo) cuando ambas validaciones fallan.',
        },
        {
          kind: 'single',
          question: 'Un administrador quiere que una impresora de red reciba siempre la IP 192.168.10.50 sin tener que configurarla manualmente en el panel de la impresora ni sacarla del ámbito DHCP. ¿Qué función DHCP utiliza?',
          options: ['Scope exclusion', 'Lease duration', 'DHCP reservation (por MAC)', 'APIPA'],
          correct: 2,
          explanation: 'Una reserva DHCP vincula la dirección MAC del equipo con una IP específica dentro del scope, entregándola siempre automáticamente.',
        },
        {
          kind: 'multi',
          question: 'Selecciona los DOS registros DNS que se almacenan como registros TXT o definen dónde llega el correo de un dominio:',
          options: [
            'MX (Mail Exchanger) para enrutar el correo entrante.',
            'AAAA para mapear dominios a direcciones IPv4.',
            'TXT para publicar políticas SPF, DKIM y DMARC.',
            'CNAME para mapear directamente a una dirección MAC.',
          ],
          correct: [0, 2],
          explanation: 'MX define los servidores de correo entrante y TXT almacena políticas de validación (SPF/DKIM/DMARC). AAAA es para IPv6 (no IPv4) y CNAME apunta a otro nombre DNS, no a una MAC.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 2.5 Y 2.6 HARDWARE DE RED, POE, APIPA
    // ─────────────────────────────────────────────
    {
      id: 'c1-2.5-hardware-net',
      objectiveCode: '2.5 / 2.6',
      type: 'lesson',
      title: 'Switches, PoE, ONT e IPv4/APIPA',
      offset: 'left',
      xp: 65,
      learnSlides: [
        {
          heading: 'Dispositivos de red y PoE',
          body: 'Un switch no gestionado (unmanaged) es plug-and-play sin VLANs. Un switch gestionado (managed) soporta VLANs, QoS, SNMP y PoE (Power over Ethernet, envía energía eléctrica y datos por el mismo cable Cat5e/6 para APs, cámaras IP y teléfonos VoIP). Si el switch no tiene PoE, se usa un PoE injector. Un ONT (Optical Network Terminal) convierte fibra óptica (FTTH) en Ethernet de cobre.',
          table: [
            ['Rango / Dirección IPv4', 'Tipo / Significado'],
            ['10.0.0.0/8', 'Privada (RFC 1918)'],
            ['172.16.0.0/12', 'Privada (172.16.x.x – 172.31.x.x)'],
            ['192.168.0.0/16', 'Privada (RFC 1918)'],
            ['169.254.0.0/16', 'APIPA — el PC NO pudo contactar al servidor DHCP'],
          ],
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un usuario reporta que perdió acceso a Internet y a los servidores de la empresa. Al ejecutar `ipconfig`, observas la dirección `169.254.42.18` con máscara `255.255.0.0` y sin Default Gateway. ¿Qué ocurrió exactamente?',
          options: [
            'El servidor DNS está caído.',
            'El equipo falló al contactar al servidor DHCP y se autoasignó una dirección APIPA.',
            'La tarjeta de red está funcionando en modo VPN.',
            'La dirección 169.254.x.x es una IP pública asignada por el ISP.',
          ],
          correct: 1,
          explanation: 'El rango 169.254.0.0/16 corresponde a APIPA (Automatic Private IP Addressing). Windows/OS se lo asigna automáticamente cuando el proceso DHCP falla (cable, VLAN o servidor DHCP caído).',
        },
        {
          kind: 'single',
          question: 'Debes instalar una cámara IP PoE en un techo donde no hay enchufe eléctrico AC cercano, pero el switch de la oficina es antiguo y no soporta PoE. ¿Cuál es la solución más económica y estándar?',
          options: [
            'Reemplazar todo el cableado por fibra óptica monomodo.',
            'Instalar un inyector PoE (PoE injector) en el cuarto de comunicaciones.',
            'Configurar un patch panel gestionado.',
            'Cambiar la dirección IP de la cámara a estática.',
          ],
          correct: 1,
          explanation: 'Un inyector PoE se coloca en línea entre un switch sin PoE y el dispositivo remoto, inyectando energía DC sobre el cable Ethernet existente.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 2.7 Y 2.8 TIPOS DE RED Y HERRAMIENTAS FÍSICAS
    // ─────────────────────────────────────────────
    {
      id: 'c1-2.8-tools',
      objectiveCode: '2.7 / 2.8',
      type: 'lesson',
      title: 'Tipos de Red (LAN/SAN) y Herramientas',
      offset: 'right',
      xp: 60,
      learnSlides: [
        {
          heading: 'Redes y herramientas de diagnóstico físico',
          body: 'SAN (Storage Area Network) es una red dedicada de ultra alta velocidad para conectar servidores con matrices de almacenamiento en bloque. WISP (Wireless ISP) entrega Internet vía radioenlaces inalámbricos a zonas rurales.',
          table: [
            ['Herramienta', 'Uso exacto en campo'],
            ['Crimper (ponchadora)', 'Fijar conectores RJ45/RJ11 en cable sin terminar'],
            ['Punchdown tool (impacto)', 'Insertar hilos en bloques 110 / patch panels'],
            ['Toner probe (generador de tonos)', 'Rastrear e identificar un cable específico dentro de un mazo'],
            ['Cable tester', 'Verificar continuidad, cortos, pines cruzados y pares abiertos'],
            ['Loopback plug', 'Probar que un puerto NIC/switch transmita y reciba localmente'],
            ['Network tap', 'Capturar tráfico pasivamente para análisis (sin afectar el enlace)'],
            ['Wi-Fi analyzer', 'Detectar saturación de canales, RSSI e interferencia RF'],
          ],
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Llegas a un cuarto de comunicaciones donde hay 60 cables Ethernet sin etiquetar saliendo del muro. Necesitas identificar exactamente cuál de ellos corresponde a la roseta de la oficina 204 sin desconectar los servidores activos. ¿Qué herramienta utilizas?',
          options: [
            'Crimper RJ45',
            'Toner probe (generador de tonos y sonda inductiva)',
            'Loopback plug',
            'Wi-Fi analyzer',
          ],
          correct: 1,
          explanation: 'El toner probe inyecta una señal audible en el puerto de la oficina 204 y la sonda permite encontrar ese mismo cable por proximidad en el mazo del rack.',
        },
        {
          kind: 'single',
          question: '¿Qué herramienta se conecta directamente en una tarjeta de red (NIC) para verificar que la interfaz puede enviar y recibir tramas correctamente sin depender del cableado ni del switch?',
          options: ['Punchdown tool', 'Loopback plug', 'Cable stripper', 'PoE injector'],
          correct: 1,
          explanation: 'Un loopback plug redirige los pines de transmisión (TX) hacia los de recepción (RX) de la propia NIC para aislar fallas físicas del puerto.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // COFRE FINAL 2X: INTEGRACIÓN REDES
    // ─────────────────────────────────────────────
    {
      id: 'u2-chest',
      objectiveCode: '2.0',
      type: 'chest',
      title: 'Cofre 2X: Integración Networking',
      offset: 'center',
      xp: 120,
      learnSlides: [
        {
          heading: 'Simulacro Final — Dominio 2.0 (23% Core 1)',
          body: 'Preguntas combinadas sin tablas. Pon a prueba puertos, APIPA, SPF/DKIM/DMARC y hardware de red bajo presión.',
          example: 'Regla: Cero fallos para limpiar la cola.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una oficina tiene un router ISP (ONT) conectado a un switch gestionado. Los teléfonos VoIP pierden calidad con cortes de voz y eco únicamente cuando alguien descarga archivos grandes en el mismo piso. ¿Qué característica del switch gestionado debes configurar?',
          options: [
            'Cambiar el estándar T568B por T568A.',
            'Habilitar QoS (Quality of Service) priorizando el tráfico VoIP en su VLAN.',
            'Desactivar el DHCP en el router.',
            'Conectar los teléfonos mediante un inyector PoE externo.',
          ],
          correct: 1,
          explanation: 'QoS (Quality of Service) prioriza el tráfico sensible a la latencia y jitter (como VoIP) sobre el tráfico masivo de datos (descargas).',
        },
        {
          kind: 'single',
          question: '¿Cuál de las siguientes direcciones IPv4 corresponde a una dirección privada válida según RFC 1918?',
          options: ['172.32.10.5', '172.20.15.4', '169.254.1.10', '192.169.1.1'],
          correct: 1,
          explanation: 'El rango privado de Clase B (RFC 1918) es 172.16.0.0 a 172.31.255.255. 172.32.x.x y 192.169.x.x son IPs públicas; 169.254.x.x es APIPA.',
        },
      ],
    },
  ],
};
