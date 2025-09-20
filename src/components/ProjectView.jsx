import React, { useState } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import DropdownMenu from './ui/DropdownMenu'
import Tabs from './ui/Tabs'
import { ArrowLeft, MessageSquare, User, Clock, CheckCircle, Circle, AlertCircle } from 'lucide-react'

const ProjectView = ({ project, data, onBack, onAnnotate, onUpdateData }) => {
  const [activeTab, setActiveTab] = useState('annotations')
  const [statusFilter, setStatusFilter] = useState('all')

  const projectAnnotations = data.annotations.filter(a => a.projectId === project.projectId)
  
  const filteredAnnotations = statusFilter === 'all' 
    ? projectAnnotations 
    : projectAnnotations.filter(a => a.status === statusFilter)

  const handleStatusChange = (annotationId, newStatus) => {
    const updatedAnnotations = data.annotations.map(annotation =>
      annotation.annotationId === annotationId
        ? { ...annotation, status: newStatus, resolvedAt: newStatus === 'Resolved' ? new Date().toISOString() : null }
        : annotation
    )

    onUpdateData({
      ...data,
      annotations: updatedAnnotations
    })
  }

  const handleAssign = (annotationId, userId) => {
    const updatedAnnotations = data.annotations.map(annotation =>
      annotation.annotationId === annotationId
        ? { ...annotation, assignedTo: userId }
        : annotation
    )

    onUpdateData({
      ...data,
      annotations: updatedAnnotations
    })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'In Progress':
        return <Clock className="w-4 h-4 text-blue-600" />
      case "Won't Fix":
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <Circle className="w-4 h-4 text-yellow-600" />
    }
  }

  const getUser = (userId) => {
    return data.users.find(u => u.userId === userId)
  }

  const tabs = [
    { id: 'annotations', label: 'Annotations', count: projectAnnotations.length },
    { id: 'activity', label: 'Activity', count: 0 }
  ]

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'To Do', label: 'To Do' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Resolved', label: 'Resolved' },
    { value: "Won't Fix", label: "Won't Fix" }
  ]

  const userOptions = data.users.map(user => ({
    value: user.userId,
    label: user.name
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-textPrimary">{project.name}</h1>
          <p className="text-textSecondary">{project.url}</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => onAnnotate(project)}
          className="flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4" />
          Add Annotation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-textPrimary">{projectAnnotations.length}</p>
            <p className="text-sm text-textSecondary">Total</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {projectAnnotations.filter(a => a.status === 'To Do').length}
            </p>
            <p className="text-sm text-textSecondary">To Do</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {projectAnnotations.filter(a => a.status === 'In Progress').length}
            </p>
            <p className="text-sm text-textSecondary">In Progress</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {projectAnnotations.filter(a => a.status === 'Resolved').length}
            </p>
            <p className="text-sm text-textSecondary">Resolved</p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Filters */}
      {activeTab === 'annotations' && (
        <div className="flex flex-col sm:flex-row gap-4">
          <DropdownMenu
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            placeholder="Filter by status"
          />
        </div>
      )}

      {/* Content */}
      {activeTab === 'annotations' && (
        <div className="space-y-4">
          {filteredAnnotations.length === 0 ? (
            <Card className="p-8 text-center">
              <MessageSquare className="w-12 h-12 text-textSecondary mx-auto mb-4" />
              <p className="text-textSecondary">No annotations found for this project.</p>
              <Button 
                variant="primary" 
                onClick={() => onAnnotate(project)}
                className="mt-4"
              >
                Add First Annotation
              </Button>
            </Card>
          ) : (
            filteredAnnotations.map(annotation => {
              const user = getUser(annotation.userId)
              const assignedUser = annotation.assignedTo ? getUser(annotation.assignedTo) : null
              
              return (
                <Card key={annotation.annotationId} className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {user?.name.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-textPrimary">{user?.name || 'Unknown User'}</p>
                          <p className="text-sm text-textSecondary">
                            {new Date(annotation.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(annotation.status)}
                          <span className="text-sm text-textSecondary">{annotation.status}</span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-md p-3">
                        <p className="text-textPrimary">{annotation.comment}</p>
                        <p className="text-xs text-textSecondary mt-2">
                          Type: {annotation.type} • Element: {annotation.elementSelector}
                        </p>
                      </div>

                      {assignedUser && (
                        <div className="flex items-center gap-2 text-sm text-textSecondary">
                          <User className="w-4 h-4" />
                          Assigned to: {assignedUser.name}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2 sm:w-48">
                      <DropdownMenu
                        options={[
                          { value: 'To Do', label: 'To Do' },
                          { value: 'In Progress', label: 'In Progress' },
                          { value: 'Resolved', label: 'Resolved' },
                          { value: "Won't Fix", label: "Won't Fix" }
                        ]}
                        value={annotation.status}
                        onChange={(status) => handleStatusChange(annotation.annotationId, status)}
                        placeholder="Change status"
                      />
                      
                      <DropdownMenu
                        options={[
                          { value: '', label: 'Unassigned' },
                          ...userOptions
                        ]}
                        value={annotation.assignedTo || ''}
                        onChange={(userId) => handleAssign(annotation.annotationId, userId)}
                        placeholder="Assign to..."
                      />
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      )}

      {activeTab === 'activity' && (
        <Card className="p-8 text-center">
          <Clock className="w-12 h-12 text-textSecondary mx-auto mb-4" />
          <p className="text-textSecondary">Activity tracking coming soon!</p>
        </Card>
      )}
    </div>
  )
}

export default ProjectView