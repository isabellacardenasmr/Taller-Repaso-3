import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import projectsData from '../data.json'
import type { Project } from '../types/Project'

type StatusFilter = Project['status'] | 'Todos'

function Dashboard() {
  // Este estado guarda los proyectos que vienen del archivo JSON.
  const [projects, setProjects] = useState<Project[]>([])
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Todos')

  useEffect(() => {
    // Simulo una carga de datos como si fuera una API externa.
    const timerId = window.setTimeout(() => {
      setProjects(projectsData as Project[])
    }, 300)

    return () => window.clearTimeout(timerId)
  }, [])

  const filteredProjects =
    statusFilter === 'Todos'
      ? projects
      : projects.filter((project) => project.status === statusFilter)

  return (
    <main className="page">
      <header className="topbar">
        <div>
          <p className="brand">GreenPoint</p>
          <h1>Dashboard de Energia Solar</h1>
        </div>
        <p className="portal-text">Cero Emisiones - Portal tecnico</p>
      </header>

      <section className="toolbar" aria-label="Filtro de proyectos">
        <div>
          <h2>Proyectos instalados</h2>
          <p>{filteredProjects.length} proyectos visibles</p>
        </div>

        <label className="filter">
          Filtrar por estado
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as StatusFilter)
            }
          >
            <option value="Todos">Todos</option>
            <option value="Activo">Activo</option>
            <option value="Mantenimiento">Mantenimiento</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </label>
      </section>

      <section className="project-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <span className={`status ${project.status.toLowerCase()}`}>
              {project.status}
            </span>
            <h3>{project.name}</h3>
            <p>{project.location}</p>
            <p className="capacity">{project.capacity} kWh</p>
            <Link to={`/proyecto/${project.id}`}>Ver parametros tecnicos</Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Dashboard
