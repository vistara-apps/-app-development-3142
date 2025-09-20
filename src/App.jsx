import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ProjectView from './components/ProjectView'
import AnnotationInterface from './components/AnnotationInterface'
import { mockData } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedAnnotation, setSelectedAnnotation] = useState(null)
  const [data, setData] = useState(mockData)

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('pixelPunditData')
    if (savedData) {
      setData(JSON.parse(savedData))
    }
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('pixelPunditData', JSON.stringify(data))
  }, [data])

  const handleViewProject = (project) => {
    setSelectedProject(project)
    setCurrentView('project')
  }

  const handleAnnotate = (project) => {
    setSelectedProject(project)
    setCurrentView('annotate')
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setSelectedProject(null)
    setSelectedAnnotation(null)
  }

  const handleBackToProject = () => {
    setCurrentView('project')
    setSelectedAnnotation(null)
  }

  const updateData = (newData) => {
    setData(newData)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            data={data}
            onViewProject={handleViewProject}
            onAnnotate={handleAnnotate}
            onUpdateData={updateData}
          />
        )
      case 'project':
        return (
          <ProjectView
            project={selectedProject}
            data={data}
            onBack={handleBackToDashboard}
            onAnnotate={handleAnnotate}
            onUpdateData={updateData}
          />
        )
      case 'annotate':
        return (
          <AnnotationInterface
            project={selectedProject}
            data={data}
            onBack={handleBackToProject}
            onUpdateData={updateData}
          />
        )
      default:
        return <Dashboard data={data} onViewProject={handleViewProject} onAnnotate={handleAnnotate} />
    }
  }

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  )
}

export default App