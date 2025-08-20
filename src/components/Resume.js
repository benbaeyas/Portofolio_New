import React from 'react'

const Resume = () => {
return (
    <section id='resume'>
        <div className="w-full p-4 text-center bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700 font-sora" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <h5 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white mt-4">View My Resume</h5>
            <p className="mb-5 text-base text-gray-500 sm:text-lg dark:text-gray-400">
                View or download my CV/Resume directly to see my experience and skills.
            </p>
            <div className="flex items-center justify-center space-x-4 mb-16 mt-10">
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 hover:bg-gray-600 focus:ring-4 focus:outline-none focus:ring-blue-300 text-white rounded-lg inline-flex items-center justify-center px-4 py-2.5 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700"
                >
                    {/* Resume/CV Icon */}
                    <svg className="me-3 w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4M12 21V3" />
                        <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                    <div className="text-left">
                        <div className="mb-1 text-xs">View or Download</div>
                        <div className="-mt-1 font-sans text-sm font-semibold">CV / Resume</div>
                    </div>
                </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-4">
                <div className="bg-black-2 dark:bg-black-2 p-6 rounded-lg shadow-xl shadow-slate-600 rounded-xl group">
                    <h6 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Certification</h6>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-left">
                        <li>Data Craft Academy: Python Essentials for Data Enthusiasts | 2025</li>
                    </ul>
                </div>
                <div className="bg-black-2 dark:bg-black-2 p-6 rounded-lg shadow-xl shadow-slate-600 rounded-xl group">
                    <h6 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200"> Organizational Experience</h6>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-left">
                        <li>Registration Division | October 2023 – November 2023 VSDL S3</li>
                        <li>PSDM Member | January 2024 – January 2025 UKM Veteran Esport</li>
                        <li>Competition Division | July 2024 – August 2024 MSL x Diesnat FIK</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
)
}

export default Resume