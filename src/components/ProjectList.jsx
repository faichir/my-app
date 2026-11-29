import ProjectItem from "./ProjectItem"
import SearchBar from "./SearchBar"

function ProjectList({projects, searchTerm, onSearchChange}) {
    return (
            <section className="card">
            <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />

            <div className="project-list">
                {projects.length === 0 ? (
                    <p className="empty">No projects found</p> ) : (
                        projects.map((project) => (
                            <ProjectItem
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            />
                        ))
                    )}
            </div>
            </section>
    )
}

export default ProjectList