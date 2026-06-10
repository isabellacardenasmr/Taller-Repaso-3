import { Link, useParams } from 'react-router-dom'
import projectsData from '../data.json'
import type { Project } from '../types/Project'

function ProjectDetail() {
  const { id } = useParams()
  const projects = projectsData as Project[]
  const project = projects.find((item) => item.id === Number(id))

  if (!project) {
    return (
      <main className="page detail-page">
        <Link className="back-link" to="/">
          Volver al dashboard
        </Link>
        <section className="detail-card">
          <h1>Proyecto no encontrado</h1>
          <p>No existe un proyecto registrado con ese codigo.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page detail-page">
      <Link className="back-link" to="/">
        Volver al dashboard
      </Link>

      <section className="detail-card">
        <span className={`status ${project.status.toLowerCase()}`}>
          {project.status}
        </span>
        <h1>{project.name}</h1>
        <p className="detail-description">{project.description}</p>

        <div className="technical-list">
          <div>
            <span>Codigo del proyecto</span>
            <strong>{project.id}</strong>
          </div>
          <div>
            <span>Ubicacion</span>
            <strong>{project.location}</strong>
          </div>
          <div>
            <span>Capacidad de generacion</span>
            <strong>{project.capacity} kWh</strong>
          </div>
          <div>
            <span>Estado actual</span>
            <strong>{project.status}</strong>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProjectDetail
