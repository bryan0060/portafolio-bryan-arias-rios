import React from 'react';
import { ABOUT_TEXT } from '../data/constants';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <h2 className="section-title">{ABOUT_TEXT.title}</h2>
        <div className="title-underline"></div>
      </div>

      <div className="about-content">
        {ABOUT_TEXT.description.map((paragraph: string, index: number) => (
          <p
            key={index}
            className="about-paragraph animate-fadeInUp"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="about-highlights">
        <div className="highlight-card animate-scaleIn delay-300">
          <h3 className="highlight-title">Arquitectura Full Stack</h3>
          <p className="highlight-text">
            Desarrollo integral de aplicaciones web, APIs RESTful y bases de datos relacionales
          </p>
        </div>

        <div className="highlight-card animate-scaleIn delay-400">
          <h3 className="highlight-title">Flujos con IA y Agentes</h3>
          <p className="highlight-text">
            Integración de OpenCode (MCPs/skills), Claude Code y LLMs para acelerar entregas con rigor
          </p>
        </div>

        <div className="highlight-card animate-scaleIn delay-500">
          <h3 className="highlight-title">Calidad y Agilidad</h3>
          <p className="highlight-text">
            Código limpio, pruebas funcionales, Code Reviews y despliegues continuos bajo Scrum
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;