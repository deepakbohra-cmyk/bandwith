import React, { useState } from "react";

export default function App() {
  const projects = [
    {
      id: 1,
      name: "Project Alpha",
      description: "A web development project focusing on UI revamp.",
      skills: ["React", "CSS", "API Integration"],
      requiredPeople: 2,
    },
    {
      id: 2,
      name: "Project Beta",
      description: "Backend optimization and microservice migration.",
      skills: ["Java", "Spring Boot", "Docker"],
      requiredPeople: 3,
    },
    {
      id: 3,
      name: "Project Gamma",
      description: "Data analysis dashboard for business insights.",
      skills: ["Python", "Pandas", "PowerBI"],
      requiredPeople: 1,
    },
  ];

  const [selectedProject, setSelectedProject] = useState(null);
  const [bandwidth, setBandwidth] = useState(40); // dummy bandwidth
  const [activeTab, setActiveTab] = useState("projects");
  const [requestStatus, setRequestStatus] = useState("");

  const requestToJoin = () => {
    setRequestStatus(`Request sent to join ${selectedProject.name}`);
  };

  return (
    <div className="p-6 flex flex-col gap-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Bandwidth Tracker Prototype</h1>

      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab("projects")}
          className={`px-4 py-2 rounded-xl ${
            activeTab === "projects" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Projects
        </button>
        <button
          onClick={() => setActiveTab("bandwidth")}
          className={`px-4 py-2 rounded-xl ${
            activeTab === "bandwidth" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          My Bandwidth
        </button>
      </div>

      {activeTab === "projects" && (
        <div className="grid grid-cols-1 gap-4">
          <h2 className="text-xl font-semibold mb-2">Project List</h2>
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-4 border rounded-xl shadow cursor-pointer hover:bg-gray-50"
              onClick={() => {
                setSelectedProject(project);
                setRequestStatus("");
              }}
            >
              <h3 className="text-lg font-bold">{project.name}</h3>
            </div>
          ))}

          {selectedProject && (
            <div className="mt-6 p-4 border rounded-xl shadow bg-white">
              <h2 className="text-2xl font-bold mb-2">{selectedProject.name}</h2>
              <p className="mb-2">{selectedProject.description}</p>
              <p className="mb-2 font-semibold">Required Skills:</p>
              <ul className="list-disc pl-6 mb-2">
                {selectedProject.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
              <p className="mb-4">People Needed: {selectedProject.requiredPeople}</p>

              <button
                onClick={requestToJoin}
                className="px-4 py-2 bg-green-600 text-white rounded-xl"
              >
                Request to Join
              </button>

              {requestStatus && (
                <p className="mt-3 text-green-700 font-semibold">{requestStatus}</p>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === "bandwidth" && (
        <div className="p-4 border rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">My Current Bandwidth</h2>
          <p className="text-lg">Available Hours: {bandwidth} hrs/week</p>
        </div>
      )}
    </div>
  );
}
