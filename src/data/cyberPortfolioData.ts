export interface CyberLabItem {
  id: string;
  code: string;
  title: string;
  category: string;
  period: string;
  tools: string[];
  summary: string;
  methodology: string[];
  sampleCommand: string;
  accent: 'lime' | 'blue';
}

export interface DefensiveScenarioLine {
  id: string;
  text: string;
  severity: 'info' | 'warn' | 'focus';
  explanation: string;
  action: string;
}

export interface DefensiveScenario {
  id: string;
  label: string;
  tool: string;
  context: string;
  lines: DefensiveScenarioLine[];
}

export const CYBER_MARQUEE_WORDS = [
  'Analista SOC',
  'Monitoreo SIEM',
  'Wireshark',
  'Nmap',
  'Kali Linux',
  'Malware Analysis',
  'Respuesta a Incidentes',
  'CompTIA Security+ & CySA+',
];

export const CYBER_ROTATING_ROLES = [
  'Monitoreo SIEM & Alertas',
  'Auditoría de Redes (Nmap)',
  'Análisis de Tráfico',
  'Análisis de Malware',
  'Defensa & Hardening',
];

export const CYBER_LABS: CyberLabItem[] = [
  {
    id: 'lab-soc',
    code: 'LAB-01',
    title: 'SOC Analyst & Monitoreo Defensivo',
    category: 'LetsDefend Learning Path',
    period: 'Completado · Oct 2025',
    tools: ['SIEM', 'Triage', 'Playbooks', 'Logs'],
    summary:
      'Entrenamiento práctico en investigación de alertas, clasificación de verdaderos y falsos positivos, documentación de incidentes y monitoreo defensivo continuo.',
    methodology: [
      'Revisión inicial de severidad, origen e IP destino en consola SIEM.',
      'Correlación de eventos de red, procesos y registros del sistema.',
      'Clasificación del incidente, contención sugerida y cierre documentado.',
    ],
    sampleCommand: 'grep -i "failed password" /var/log/auth.log | tail -n 10',
    accent: 'lime',
  },
  {
    id: 'lab-malware',
    code: 'LAB-02',
    title: 'Malware Analysis Skill Path',
    category: 'LetsDefend Skill Path',
    period: 'Completado · Oct 2025',
    tools: ['IoCs', 'Análisis Estático', 'Hashes', 'Sandbox'],
    summary:
      'Ruta enfocada en reconocer archivos sospechosos, extraer indicadores de compromiso (IoC) y comprender técnicas básicas de persistencia sin exponer sistemas reales.',
    methodology: [
      'Cálculo y verificación de hash SHA-256 en entorno aislado.',
      'Inspección de cadenas de texto legibles, dominios y puertos embebidos.',
      'Registro de indicadores (IP, hash, ruta) para fortalecer reglas de detección.',
    ],
    sampleCommand: 'sha256sum muestra_aislada.bin && strings -n 6 muestra_aislada.bin | head',
    accent: 'blue',
  },
  {
    id: 'lab-network',
    code: 'LAB-03',
    title: 'Auditoría de Redes y Tráfico',
    category: 'Proyecto Académico · VMs',
    period: '2024 – 2025',
    tools: ['Nmap', 'Wireshark', 'Kali Linux', 'VirtualBox'],
    summary:
      'Escaneo controlado de puertos y servicios en máquinas virtuales, captura de paquetes para detectar conexiones anómalas y documentación de medidas de mitigación.',
    methodology: [
      'Descubrimiento de hosts activos y puertos abiertos en red aislada de laboratorio.',
      'Inspección de tráfico DNS, HTTP y handshakes TCP con Wireshark.',
      'Informe técnico priorizando servicios expuestos y recomendaciones de firewall.',
    ],
    sampleCommand: 'nmap -sV -sC -Pn 192.168.56.101 -oN reporte_lab.txt',
    accent: 'lime',
  },
  {
    id: 'lab-comptia',
    code: 'LAB-04',
    title: 'Preparación CompTIA Security+ y CySA+',
    category: 'LetsDefend Preparation Paths',
    period: '2024 – 2025',
    tools: ['Control de Acceso', 'Hardening', 'Vulnerabilidades', 'Defensa'],
    summary:
      'Rutas orientadas a fundamentos de seguridad empresarial, detección de amenazas, gestión de vulnerabilidades y arquitectura defensiva para entornos Linux y Windows.',
    methodology: [
      'Revisión de superficies de ataque comunes y controles preventivos.',
      'Aplicación de principios de mínimo privilegio y endurecimiento de equipos.',
      'Evaluación estructurada de hallazgos y planes de remediación.',
    ],
    sampleCommand: 'ss -tulnp && sudo ufw status verbose',
    accent: 'blue',
  },
];

export const DEFENSIVE_SCENARIOS: DefensiveScenario[] = [
  {
    id: 'nmap',
    label: 'Escaneo Nmap',
    tool: 'nmap -sV 192.168.56.101',
    context:
      'Ejemplo educativo de laboratorio: haz clic en cada línea de salida para ver cómo interpreta un analista los servicios expuestos.',
    lines: [
      {
        id: 'nm-1',
        text: '22/tcp   open   ssh      OpenSSH 8.9p1 Ubuntu',
        severity: 'focus',
        explanation:
          'Puerto de administración remota activo. Es válido si solo se accede desde la red interna o mediante llaves SSH.',
        action:
          'Deshabilitar acceso por contraseña para root, limitar por firewall e implementar Fail2Ban.',
      },
      {
        id: 'nm-2',
        text: '80/tcp   open   http     nginx 1.18.0',
        severity: 'info',
        explanation:
          'Servidor web sirviendo tráfico sin cifrar (HTTP). Expone formularios o sesiones si no redirige a HTTPS.',
        action:
          'Forzar redirección a 443/TLS, ocultar versión del servidor y aplicar cabeceras de seguridad.',
      },
      {
        id: 'nm-3',
        text: '3306/tcp open   mysql    MySQL 8.0 (exposed)',
        severity: 'warn',
        explanation:
          'Base de datos accesible fuera de localhost. Aumenta el riesgo de fuerza bruta o explotación directa.',
        action:
          'Restringir bind-address a 127.0.0.1 o a la subred de aplicación detrás del firewall.',
      },
    ],
  },
  {
    id: 'authlog',
    label: 'Logs Auth Linux',
    tool: 'tail -n 3 /var/log/auth.log',
    context:
      'Ejemplo educativo de triage de accesos: selecciona una línea para revisar qué buscaría un analista SOC.',
    lines: [
      {
        id: 'au-1',
        text: 'Dec 29 03:11:04 srv sshd: Failed password for invalid user admin from 10.0.0.44',
        severity: 'warn',
        explanation:
          'Intento de autenticación con un usuario común inexistente («admin»), típico de pruebas automatizadas o fuerza bruta.',
        action:
          'Verificar si la misma IP repite intentos en ventana corta y revisar reglas de bloqueo.',
      },
      {
        id: 'au-2',
        text: 'Dec 29 03:11:07 srv sshd: Failed password for invalid user admin from 10.0.0.44',
        severity: 'warn',
        explanation:
          'Repetición a los 3 segundos desde el mismo origen. Confirma patrón secuencial de intentos.',
        action:
          'Correlacionar en el SIEM con otros hosts del segmento y evaluar bloqueo temporal.',
      },
      {
        id: 'au-3',
        text: 'Dec 29 03:12:18 srv sshd: Accepted publickey for analyst from 10.0.0.12',
        severity: 'info',
        explanation:
          'Inicio de sesión legítimo mediante llave pública desde una IP interna autorizada.',
        action:
          'Validar contra inventario de estaciones autorizadas antes de cerrar la revisión.',
      },
    ],
  },
  {
    id: 'wireshark',
    label: 'Filtro Wireshark',
    tool: 'dns || tcp.flags.syn == 1',
    context:
      'Ejemplo educativo de análisis de paquetes: haz clic en cada paquete capturado para leer su significado defensivo.',
    lines: [
      {
        id: 'ws-1',
        text: '12  192.168.56.10 -> 192.168.56.101  TCP  [SYN] Seq=0 DstPort=22',
        severity: 'info',
        explanation:
          'Inicio estándar del handshake TCP de tres vías hacia el puerto SSH. Uno solo suele ser normal.',
        action:
          'Si se observan cientos de SYN seguidos a múltiples puertos, podría tratarse de un escaneo.',
      },
      {
        id: 'ws-2',
        text: '27  192.168.56.101 -> 8.8.8.8        DNS  Query A update-check.example',
        severity: 'focus',
        explanation:
          'Consulta DNS saliente para resolver un dominio. En un SOC se contrasta el dominio contra listas de reputación.',
        action:
          'Comprobar qué proceso inició la conexión y si el dominio pertenece a software aprobado.',
      },
      {
        id: 'ws-3',
        text: '31  192.168.56.10 -> 192.168.56.101  TCP  [RST, ACK] DstPort=445',
        severity: 'warn',
        explanation:
          'Intento hacia el puerto SMB (445) rechazado por el destino. Conviene vigilar movimiento lateral.',
        action:
          'Auditar si el host origen debería intentar conexiones SMB y bloquear entre segmentos no necesarios.',
      },
    ],
  },
];

export const CYBER_QUICK_COMMANDS = [
  'whoami',
  'skills',
  'labs',
  'certs',
  'contacto',
  'help',
] as const;

export const CYBER_TOOLS_STACK = [
  { name: 'Kali Linux', note: 'Entornos de prueba y laboratorio' },
  { name: 'Nmap', note: 'Descubrimiento de hosts y puertos' },
  { name: 'Wireshark', note: 'Inspección y filtrado de paquetes' },
  { name: 'SIEM', note: 'Correlación y triage de alertas' },
  { name: 'Firewalls', note: 'Segmentación y control básico' },
  { name: 'Windows / Linux', note: 'Revisión de logs y hardening' },
];
