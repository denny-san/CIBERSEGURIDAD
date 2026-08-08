import React from 'react';

const CV: React.FC = () => {
    const handlePrint = () => {
        window.print();
    };

    const skills = [
        { title: "Análisis de Logs", proficiency: 95 },
        { title: "Operaciones SIEM", proficiency: 90 },
        { title: "Defensa de Red", proficiency: 85 },
        { title: "Forense de Red", proficiency: 88 },
        { title: "Escaneo de Vulnerabilidades", proficiency: 92 },
        { title: "Respuesta a Incidentes", proficiency: 80 },
        { title: "Kali Linux / Auditoría", proficiency: 88 },
    ];

    const experiences = [
        {
            title: "Asistente de Soporte Técnico",
            company: "Centro de Formación Tecnológica",
            period: "2024 – 2025",
            tasks: [
                "Configuración de firewalls y segmentación de redes críticas.",
                "Monitoreo proactivo de tráfico anómalo en entornos corporativos.",
                "Gestión de auditorías de red para validación de parches de seguridad."
            ]
        },
        {
            title: "Auditoría de Redes Simulada",
            company: "Proyecto Académico Especializado",
            period: "2024",
            tasks: [
                "Escaneo integral con Nmap para detección de servicios vulnerables.",
                "Documentación técnica de riesgos basada en estándares CVSS.",
                "Hardening de servidores Windows y Linux contra exploits conocidos."
            ]
        },
        {
            title: "Prácticas de Seguridad Informática",
            company: "Simulación Corporativa",
            period: "2023",
            tasks: [
                "Análisis diario de logs SIEM para detección de intrusos.",
                "Despliegue de soluciones EDR y antivirus centralizado.",
                "Capacitación de personal en protocolos de defensa activa."
            ]
        }
    ];

    const certifications = [
        "Analista de Seguridad SOC (LetsDefend)",
        "Analista de Malware (LetsDefend)",
        "CompTIA Security+",
        "CompTIA CySA+",
        "Hacking Ético (Introducción)",
        "Fundamentos Ciberseguridad (Cisco Academy)",
        "Básico en Redes (Cisco Academy)"
    ];

    return (
        <div className="min-h-screen bg-white p-4 pb-28 text-black sm:p-8 sm:pb-28 md:p-16 print:p-0">
            <div className="mx-auto max-w-4xl border border-gray-200 p-5 shadow-sm sm:p-8 md:p-12 print:border-none print:shadow-none">

                {/* Header Section */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-black pb-8 mb-10 gap-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="w-24 h-24 border border-black overflow-hidden bg-gray-50 flex-shrink-0">
                            <img
                                src="/IMG/IMG DENNY.jpeg"
                                alt="Denny Sánchez"
                                className="w-full h-full object-cover grayscale"
                            />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Denny Sánchez</h1>
                            <h2 className="text-xl font-bold text-gray-600 uppercase tracking-widest">Especialista en Seguridad SOC</h2>
                        </div>
                    </div>
                    <div className="md:mt-0 text-right space-y-1 font-mono text-xs uppercase self-end md:self-center">
                        <p>dennyanalisis@gmail.com</p>
                        <p>829-978-2579</p>
                        <p>República Dominicana</p>
                        <p className="lowercase">linkedin.com/in/denny-sanchez-6910b537b/</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Main Column */}
                    <div className="md:col-span-2 space-y-10">

                        {/* Experience Section */}
                        <section>
                            <h3 className="text-lg font-bold uppercase border-b border-black pb-2 mb-6">Experiencia Profesional</h3>
                            <div className="space-y-8">
                                {experiences.map((exp, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-md uppercase">{exp.title}</h4>
                                            <span className="text-xs font-mono font-bold bg-gray-100 px-2 py-0.5">{exp.period}</span>
                                        </div>
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-3">{exp.company}</p>
                                        <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 leading-relaxed pl-2">
                                            {exp.tasks.map((task, tidx) => (
                                                <li key={tidx}>{task}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-10">

                        {/* Skills Section */}
                        <section>
                            <h3 className="text-lg font-bold uppercase border-b border-black pb-2 mb-6">Habilidades</h3>
                            <div className="space-y-4">
                                {skills.map((skill, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between mb-1">
                                            <span className="text-xs font-bold uppercase tracking-tight">{skill.title}</span>
                                            <span className="text-xs font-mono">{skill.proficiency}%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-1.5 overflow-hidden">
                                            <div className="bg-black h-full" style={{ width: `${skill.proficiency}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Certifications Section */}
                        <section>
                            <h3 className="text-lg font-bold uppercase border-b border-black pb-2 mb-6">Certificaciones</h3>
                            <ul className="space-y-3">
                                {certifications.map((cert, idx) => (
                                    <li key={idx} className="text-xs font-bold uppercase text-gray-700 flex gap-2">
                                        <span className="text-black">•</span>
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </div>
                </div>

                {/* Footer info for print */}
                <footer className="mt-16 pt-8 border-t border-gray-100 text-[10px] text-gray-400 font-mono text-center uppercase tracking-widest hidden print:block">
                    Este documento fue generado dinámicamente desde denny-sanchez.github.io/portafolio
                </footer>
            </div>

            {/* Floating Action Buttons for Web View */}
            <div className="fixed bottom-4 left-1/2 flex w-[calc(100%-2rem)] -translate-x-1/2 gap-2 sm:bottom-8 sm:w-auto sm:gap-4 print:hidden">
                <button
                    onClick={() => window.history.back()}
                    className="flex flex-1 items-center justify-center gap-2 border border-gray-300 bg-gray-100 px-3 py-3 text-[9px] font-bold uppercase tracking-widest text-black transition-all hover:bg-gray-200 sm:flex-none sm:px-6 sm:text-[10px]"
                >
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Volver
                </button>
                <button
                    onClick={handlePrint}
                    className="flex flex-1 items-center justify-center gap-2 bg-black px-3 py-3 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-xl transition-all hover:scale-105 sm:flex-none sm:gap-3 sm:px-8 sm:py-4 sm:text-[10px] sm:tracking-[0.2em]"
                >
                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                    Descargar PDF / Imprimir
                </button>
            </div>

            <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .min-h-screen {
            min-height: auto !important;
            padding: 0 !important;
          }
          @page {
            margin: 1cm;
          }
        }
      `}</style>
        </div>
    );
};

export default CV;
