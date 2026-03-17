import { Linkedin, Github, Mail, SendHorizontal, Moon, Sun, FileText, MapPin } from 'lucide-react';
import React, { useState } from 'react';
import { Divider, SkillsResolve, ProjectsResolve, WorkResolve, CertificatesResolve, EducationResolve, ContributionResolve } from '../utils/utils'

import about from '../Data/About';
import skills from '../Data/Skills';
import projects from '../Data/Projects';
import internships from '../Data/Work';
import certificates from '../Data/Certificates';
import education from '../Data/Education';
import contribution from '../Data/Contribution';

import './index.css'

const Home = () => {
    const [darkMode, setdarkMode] = useState(false);

    const toggle = () => setdarkMode(prev => !prev);

    return (
        <div className={`Main-container ${darkMode ? 'dark' : 'light'}`}>
            <div className='first-section'>
                <img src='/images/logo.jpg' height={90} width={90} alt="profile-image"/>
                <div className='start'>
                    <span className='my-name'>DHATCHAYANI M</span>
                    <span className='my-location'>
                        <MapPin /> Chennai, India
                    </span>
                </div>

                <div className='my-links'>
                    <span>
                        <a href='mailto:dhatchayanim06@gmail.com' className='download-button'>
                            dhatchayanim06@gmail.com
                        </a>
                    </span>

                    <span>
                        <a
                            href='https://github.com/Dhatchayani2006'
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Github />
                        </a>
                    </span>

                    <span>
                        <a
                            href='https://www.linkedin.com/in/dhatchayani-m-aa55952b8/'
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Linkedin />
                        </a>
                    </span>

                    <span onClick={toggle}>
                        {darkMode ? <Moon /> : <Sun />}
                    </span>
                </div>
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{about.title}</div>
                <div className='description'>
                    <div className='description'>{about.description}</div>

                    <a
                        href={about.resume}
                        download="Dhatchayani-M.pdf"
                        className='download-button'
                    >
                        <FileText className='download' />
                        Download CV
                    </a>
                </div>
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{skills.title}</div>

                <div className='skills-container'>
                    {skills.categories?.map((category, index) => (
                        <SkillsResolve
                            key={index}
                            name={category.name}
                            skills={category.skills}
                        />
                    ))}
                </div>
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{projects.title}</div>

                <div className='skills-container'>
                    <ProjectsResolve projects={projects.projects} />
                </div>
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{internships.title}</div>

                <div className='skills-container'>
                    <WorkResolve work={internships.experiences} />
                </div>
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{certificates.title}</div>

                <CertificatesResolve certificates={certificates.items} />
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{education.title}</div>

                <EducationResolve
                    education={education.items}
                    img={education.image}
                />
            </div>

            <Divider />

            <div className='section'>
                <div className='title'>{contribution.title}</div>

                <div className='skills-container'>
                    <ContributionResolve contributions={contribution.projects} />
                </div>
            </div>

            <footer className="footer">
                <div className="footer-content">

                    <SendHorizontal className="footer-icon" />

                    <div className="footer-links">
                        <a href="mailto:dhatchayanim06@gmail.com">
                            <Mail size={16} /> dhatchayanim06@gmail.com
                        </a>

                        <a
                            href="https://github.com/Dhatchayani2006"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Github size={16} /> GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/dhatchayani-m-aa55952b8/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Linkedin size={16} /> LinkedIn
                        </a>

                        <span className="footer-copy">
                            © {new Date().getFullYear()} Dhatchayani M
                        </span>

                    </div>

                    <SendHorizontal className="footer-icon flip-icon" />

                </div>
            </footer>
        </div>
    )
}

export default Home