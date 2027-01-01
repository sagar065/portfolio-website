import React, { useContext } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FaArrowLeft } from 'react-icons/fa';
import { projects } from '../assets/data';
import ProjectCard from '../components/projectSection/ProjectCard';
import { AppContext } from '../context/AppContext';

const Projects = () => {
  const { theme } = useContext(AppContext);

  return (
    <section
      className={`min-h-screen py-20 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-white text-richblack-900'
          : 'bg-richblack-800 text-pure-greys-25'
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-8">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition duration-300 ${
              theme === 'light'
                ? 'border border-purple bg-purple/20 hover:bg-purple text-richblack-900 font-semibold'
                : 'bg-richblack-700 hover:bg-richblack-900 text-pure-greys-25'
            }`}
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </Link>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
          All <span className="text-blue-500">Projects</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id ?? index}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;