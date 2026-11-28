import React from 'react';
import { FaBriefcase, FaServer, FaLayerGroup, FaDatabase, FaRobot } from 'react-icons/fa';
import { PERSONAL_INFO } from '../data/constants';
import './Experience.css';

const Experience = () => {
  const responsibilities = [
    {
      icon: <FaLayerGroup />,
      title: "Desarrollo Frontend",
      description: "Construcción de SPAs dinámicas, responsivas y modulares con React, TypeScript y Tailwind CSS"
    },
    {
      icon: <FaServer />,
      title: "Backend y APIs",
      description: "Diseño e implementación de APIs RESTful, servicios serverless y lógica de negocio con Node.js y Python"
    },
    {
      icon: <FaDatabase />,
      title: "Bases de Datos y Calidad",
      description: "Modelado en PostgreSQL/MySQL, optimización SQL, pruebas funcionales y Code Reviews"
    },
    {
      icon: <FaRobot />,
      title: "Flujos con IA y Automatización",
      description: "Integración de agentes de código (Claude Code, OpenCode, MCPs) y automatización para acelerar entregas"
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2 className="section-title">Experiencia Profesional</h2>
        <div className="title-underline"></div>
      </div>

      <div className="experience-content">
        <div className="experience-card animate-fadeInUp">
          <div className="experience-header">
            <div className="experience-icon">
              <FaBriefcase />
            </div>
            <div className="experience-info">
              <h3 className="experience-position">{PERSONAL_INFO.company.role}</h3>
              <h4 className="experience-company">{PERSONAL_INFO.company.name}</h4>
              <p className="experience-date">Enero 2025 - Mayo 2026</p>
            </div>
          </div>

          <div className="experience-description">
            <p>
              Como Desarrollador Full Stack en Noah Technology Solutions, participé en el ciclo completo de 
              construcción de aplicaciones web, enfocándome en interfaces reactivas, APIs RESTful, 
              optimización de bases de datos y flujos modernos de ingeniería asistidos por IA.
            </p>
          </div>

          <div className="responsibilities-grid">
            {responsibilities.map((item, index) => (
              <div
                key={index}
                className="responsibility-card animate-scaleIn"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="responsibility-icon">{item.icon}</div>
                <h5 className="responsibility-title">{item.title}</h5>
                <p className="responsibility-description">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="experience-skills">
            <h5 className="skills-title">Impacto Técnico y Metodologías:</h5>
            <ul className="skills-list">
              <li>
                Desarrollé e integré aplicaciones Full Stack bajo arquitecturas desacopladas (Frontend/Backend), 
                garantizando código limpio, modular y mantenible.
              </li>
              <li>
                Implementé sincronización de datos en tiempo real, persistencia offline y automatización de 
                flujos operativos conectados a servicios backend.
              </li>
              <li>
                Diseñé esquemas relacionales en PostgreSQL y MySQL, optimizando consultas e índices para 
                mejorar los tiempos de respuesta del servidor.
              </li>
              <li>
                Ejecuté pruebas funcionales, revisiones de código (Code Reviews) y documentación técnica bajo 
                metodología Scrum, apoyado en agentes de IA (Claude Code, OpenCode/MCPs) y Git/GitHub.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;