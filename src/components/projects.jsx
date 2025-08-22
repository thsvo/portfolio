import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";

export default function Projects() {
	const [loading, setLoading] = useState(true);

	// Static project data from Tariqul's resume
	const repos = [
		{
			id: 1,
			name: "Vromon-Bilash",
			description: "A travel-focused platform with responsive design, smooth animations, 24/7 support features, real-time tour booking, and high-security UI/UX experiences.",
			html_url: "#",
			homepage: "https://vromonbilas.com/",
			language: "Next.js",
			stargazers_count: 0,
			updated_at: "2024-12-01T00:00:00Z",
			size: 2048
		},
		{
			id: 2,
			name: "World-of-Walker",
			description: "Collaborated with the front-end team to build a user-friendly interface and contributed to system design focusing on architecture, user interface, back-end services.",
			html_url: "#",
			homepage: "https://alanwalker-phi.vercel.app/en",
			language: "React",
			stargazers_count: 0,
			updated_at: "2024-11-01T00:00:00Z",
			size: 1536
		},
		{
			id: 3,
			name: "ALAN-WALKER",
			description: "A high-performance Next.js project with smooth animations, responsive UI, and optimized user experience. Includes user authentication for secure access.",
			html_url: "#",
			homepage: "https://wow-platform.vercel.app/",
			language: "Next.js",
			stargazers_count: 0,
			updated_at: "2024-10-01T00:00:00Z",
			size: 1792
		},
		{
			id: 4,
			name: "Daimoon-Media",
			description: "Full-stack project with Node.js backend, multiple API integrations, payment gateway, and headless CMS. Includes secure user authentication.",
			html_url: "#",
			homepage: "https://daimoon.media/",
			language: "Node.js",
			stargazers_count: 0,
			updated_at: "2024-09-01T00:00:00Z",
			size: 2304
		}
	];

	const repoDetails = {
		"Vromon-Bilash": {
			languages: ["Next.js", "TypeScript", "TailwindCSS", "GSAP", "Lenis"],
			description: "Engineered a travel-focused platform using Next.js with TypeScript, incorporating TailwindCSS, GSAP, and Lenis to deliver responsive site design..."
		},
		"World-of-Walker": {
			languages: ["React", "Node.js", "JavaScript"],
			description: "Collaborated with the front-end team to build a user-friendly interface and contributed to system design..."
		},
		"ALAN-WALKER": {
			languages: ["Next.js", "TypeScript", "TailwindCSS", "GSAP", "Lenis"],
			description: "Developed a high-performance Next.js (v15.3.3) project with TypeScript, TailwindCSS, GSAP, and Lenis..."
		},
		"Daimoon-Media": {
			languages: ["Node.js", "Express.js", "React", "WordPress"],
			description: "Developed the back-end using Node.js, Express.js, Mollie Payment Gateway, Spotify API, Soundcloud API..."
		}
	};

	useEffect(() => {
		// Simulate loading time
		const timer = setTimeout(() => {
			setLoading(false);
		}, 1000);

		return () => clearTimeout(timer);
	}, []);

	const getStatusColor = () => "text-green-500";
	const getStatusIcon = () => "✓";

	return (
		<>
			<section id="projects" className="max-w-full px-4 sm:px-8 md:px-16 lg:px-40 pb-8 md:pb-4 mt-12 md:mt-20 relative overflow-hidden">
				<div className="mb-8 text-center md:text-left">
					<h1 className="text-3xl sm:text-4xl mb-4">
						<span className="text-gray-50"># </span>
						<span className="text-green-500">projects</span>
					</h1>
					<p className="text-gray-500 text-base sm:text-lg">
						{">"} List of my coding projects and contributions
					</p>
					<div className="mt-4 w-32 h-px bg-green-500 mx-auto md:mx-0"></div>
				</div>

				{loading ? (
					<div className="text-center text-green-500 font-mono">
						<div className="animate-pulse">Loading projects...</div>
						<div className="text-xs text-green-500/50 mt-2">Fetching repository data and languages...</div>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
						{repos.slice(0, 12).map((repo) => {
							const details = repoDetails[repo.name] || {};
							const languages = details.languages || (repo.language ? [repo.language] : []);
							const description = details.description || repo.description || "A coding project showcasing various programming concepts and implementations.";
							
							return (
								<div key={repo.id} className="bg-black border-2 border-green-500/30 hover:border-green-500/60 transition-all duration-300 group w-full">
									{/* Terminal Header */}
									<div className="bg-green-500/10 border-b border-green-500/30 px-3 sm:px-4 py-2 flex items-center justify-between">
										<div className="flex items-center space-x-2 min-w-0 flex-1">
											<div className="flex space-x-1 flex-shrink-0">
												<div className="w-2 h-2 bg-red-500 rounded-full"></div>
												<div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
												<div className="w-2 h-2 bg-green-500 rounded-full"></div>
											</div>
											<span className="text-xs text-green-500 font-mono truncate" title={`project_${repo.name}.exe`}>
												{repo.name.length > 20 ? `${repo.name.substring(0, 20)}...` : `project_${repo.name}`}.exe
											</span>
										</div>
										<div className="flex items-center space-x-2 flex-shrink-0">
											{repo.stargazers_count > 0 && (
												<span className="text-xs text-yellow-500 font-mono hidden sm:inline">⭐ {repo.stargazers_count}</span>
											)}
											<span className={`text-xs font-mono ${getStatusColor()}`}>
												{getStatusIcon()} <span className="hidden sm:inline">public</span>
											</span>
										</div>
									</div>

									{/* Project Content */}
									<div className="p-3 sm:p-4">
										<h3 className="text-lg sm:text-xl text-green-500 font-mono mb-3 group-hover:text-green-400 transition-colors break-words">
											{repo.name.replace(/-/g, ' ').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
										</h3>
										<p className="text-gray-400 text-sm mb-4 leading-relaxed">
											{description.length > 120 ? `${description.substring(0, 120)}...` : description}
										</p>

										{/* Technologies */}
										<div className="mb-4">
											<div className="text-xs text-green-500/70 mb-2 font-mono">{">"} Technologies:</div>
											<div className="flex flex-wrap gap-1">
												{languages.length > 0 ? (
													languages.map((lang, index) => (
														<span key={index} className="text-xs bg-green-500/10 border border-green-500/30 px-2 py-1 text-green-500 font-mono">
															{lang}
														</span>
													))
												) : (
													<span className="text-xs text-gray-500 font-mono">Detecting...</span>
												)}
											</div>
										</div>

										{/* Repository Stats */}
										<div className="mb-4 flex items-center space-x-4 text-xs text-gray-500">
											<div className="flex items-center space-x-1">
												<span className="w-2 h-2 bg-green-500 rounded-full"></span>
												<span>Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
											</div>
											{repo.size > 0 && (
												<div>{(repo.size / 1024).toFixed(1)} MB</div>
											)}
										</div>

										{/* Links */}
										<div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-6">
											<a
												href={repo.html_url}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center space-x-2 text-gray-400 hover:text-green-500 transition-colors group/link"
											>
												
												
											</a>
											{repo.homepage && (
												<a
													href={repo.homepage}
													target="_blank"
													rel="noopener noreferrer"
													className="flex items-center space-x-2 text-gray-400 hover:text-green-500 transition-colors group/link"
												>
													<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
														<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
													</svg>
													<span className="text-xs font-mono group-hover/link:underline">live</span>
												</a>
											)}
											{languages.includes('JavaScript') || languages.includes('TypeScript') || languages.includes('Python') ? (
												<div className="flex items-center space-x-1 text-xs text-green-500/50">
													<span>🚀</span>
													<span className="font-mono">deployable</span>
												</div>
											) : null}
										</div>

										{/* Terminal-style command line */}
										<div className="mt-4 text-xs text-green-500/50 font-mono">
											{">"} git clone {repo.html_url.replace('https://github.com/', 'git@github.com:')}.git
										</div>
									</div>
								</div>
							);
						})}
					</div>
				)}

				{/* Bottom Section */}
				<div className="mt-12 sm:mt-16 text-center">
					<div className="inline-block bg-green-500/10 border border-green-500/30 px-4 sm:px-6 py-4 max-w-full">
						<div className="text-green-500 font-mono mb-2 text-sm sm:text-base">{">"} Want to collaborate?</div>
						<p className="text-gray-400 text-xs sm:text-sm mb-4">
							I'm always open to interesting projects and opportunities
						</p>
						<a
							href="mailto:imthsvo@gmail.com"
							className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500 px-3 sm:px-4 py-2 text-green-500 hover:bg-green-500/30 transition-colors font-mono text-xs sm:text-sm"
						>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
								<path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819l6.545 4.91 6.545-4.91h3.819A1.636 1.636 0 0 1 24 5.457z"/>
							</svg>
							<span>contact.me()</span>
						</a>
					</div>
				</div>

				<div className="fixed bottom-8 right-8 text-green-500/20 font-mono text-xs pointer-events-none hidden md:block">
					<div className="animate-pulse">
						{">"} projects.length: {repos.length}
					</div>
				</div>
			</section>
		</>
	);
}