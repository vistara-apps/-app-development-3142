import React, { useState } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import Input from './ui/Input'
import Dialog from './ui/Dialog'
import { Plus, Eye, MessageSquare, Globe, Clock, User } from 'lucide-react'

const Dashboard = ({ data, onViewProject, onAnnotate, onUpdateData }) => {
  const [showCreateProject, setShowCreateProject] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [projectUrl, setProjectUrl] = useState('')

  const handleCreateProject = () => {
    if (!projectName.trim() || !projectUrl.trim()) return

    const newProject = {
      projectId: Date.now().toString(),
      name: projectName.trim(),
      url: projectUrl.trim(),
      createdAt: new Date().toISOString()
    }

    const updatedData = {
      ...data,
      projects: [...data.projects, newProject]
    }

    onUpdateData(updatedData)
    setProjectName('')
    setProjectUrl('')
    setShowCreateProject(false)
  }

  const getProjectAnnotations = (projectId) => {
    return data.annotations.filter(annotation => annotation.projectId === projectId)
  }

  const getRecentActivity = () => {
    const allAnnotations = data.annotations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    return allAnnotations.slice(0, 5)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Dashboard</h1>
          <p className="text-textSecondary mt-1">Manage your projects and feedback</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setShowCreateProject(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary">{data.projects.length}</p>
              <p className="text-sm text-textSecondary">Projects</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary">{data.annotations.length}</p>
              <p className="text-sm text-textSecondary">Annotations</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary">
                {data.annotations.filter(a => a.status === 'To Do').length}
              </p>
              <p className="text-sm text-textSecondary">Pending</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary">
                {data.annotations.filter(a => a.status === 'Resolved').length}
              </p>
              <p className="text-sm text-textSecondary">Resolved</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Projects Grid */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-6">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map(project => {
            const annotations = getProjectAnnotations(project.projectId)
            const pendingCount = annotations.filter(a => a.status === 'To Do').length
            
            return (
              <Card key={project.projectId} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-textPrimary">{project.name}</h3>
                    <p className="text-sm text-textSecondary truncate">{project.url}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-textSecondary">
                    <span>{annotations.length} annotations</span>
                    {pendingCount > 0 && (
                      <span className="text-yellow-600">{pendingCount} pending</span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onViewProject(project)}
                      className="flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      View
                    </Button>
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => onAnnotate(project)}
                      className="flex items-center gap-1"
                    >
                      <MessageSquare className="w-3 h-3" />
                      Annotate
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-6">Recent Activity</h2>
        <Card className="p-6">
          <div className="space-y-4">
            {getRecentActivity().map(annotation => {
              const project = data.projects.find(p => p.projectId === annotation.projectId)
              const user = data.users.find(u => u.userId === annotation.userId)
              
              return (
                <div key={annotation.annotationId} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {user?.name.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-textPrimary">
                      <span className="font-medium">{user?.name || 'Unknown'}</span> added an annotation to{' '}
                      <span className="font-medium">{project?.name || 'Unknown Project'}</span>
                    </p>
                    <p className="text-xs text-textSecondary mt-1 truncate">{annotation.comment}</p>
                    <p className="text-xs text-textSecondary mt-1">
                      {new Date(annotation.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    annotation.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                    annotation.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {annotation.status}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Create Project Dialog */}
      <Dialog open={showCreateProject} onClose={() => setShowCreateProject(false)}>
        <div className="p-6">
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Create New Project</h2>
          <div className="space-y-4">
            <Input
              label="Project Name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter project name"
            />
            <Input
              label="Website URL"
              value={projectUrl}
              onChange={(e) => setProjectUrl(e.target.value)}
              placeholder="https://example.com"
            />
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => setShowCreateProject(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={handleCreateProject}
                className="flex-1"
                disabled={!projectName.trim() || !projectUrl.trim()}
              >
                Create Project
              </Button>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default Dashboard