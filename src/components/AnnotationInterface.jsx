import React, { useState, useRef, useEffect } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import Textarea from './ui/Textarea'
import { ArrowLeft, MessageSquare, Pen, Square, Type, Save, X } from 'lucide-react'

const AnnotationInterface = ({ project, data, onBack, onUpdateData }) => {
  const [mode, setMode] = useState('view') // 'view', 'annotate'
  const [annotationType, setAnnotationType] = useState('comment')
  const [annotations, setAnnotations] = useState([])
  const [activeAnnotation, setActiveAnnotation] = useState(null)
  const [comment, setComment] = useState('')
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    // Load existing annotations for this project
    const projectAnnotations = data.annotations.filter(a => a.projectId === project.projectId)
    setAnnotations(projectAnnotations)
  }, [data.annotations, project.projectId])

  const handleCanvasClick = (e) => {
    if (mode !== 'annotate') return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newAnnotation = {
      id: Date.now(),
      x,
      y,
      type: annotationType,
      comment: '',
      isNew: true
    }

    setActiveAnnotation(newAnnotation)
    setComment('')
  }

  const handleSaveAnnotation = () => {
    if (!activeAnnotation || !comment.trim()) return

    const newAnnotation = {
      annotationId: Date.now().toString(),
      projectId: project.projectId,
      userId: data.users[0].userId, // Using first user as current user
      elementSelector: `canvas-${activeAnnotation.x}-${activeAnnotation.y}`,
      comment: comment.trim(),
      type: activeAnnotation.type,
      coordinates: `${activeAnnotation.x},${activeAnnotation.y}`,
      status: 'To Do',
      createdAt: new Date().toISOString(),
      resolvedAt: null
    }

    const updatedData = {
      ...data,
      annotations: [...data.annotations, newAnnotation]
    }

    onUpdateData(updatedData)
    setActiveAnnotation(null)
    setComment('')
    setMode('view')
  }

  const handleCancelAnnotation = () => {
    setActiveAnnotation(null)
    setComment('')
  }

  const projectAnnotations = data.annotations.filter(a => a.projectId === project.projectId)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Project
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-textPrimary">Annotate: {project.name}</h1>
          <p className="text-textSecondary">{project.url}</p>
        </div>
      </div>

      {/* Tools */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-textPrimary">Mode:</span>
            <Button
              variant={mode === 'view' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setMode('view')}
            >
              View
            </Button>
            <Button
              variant={mode === 'annotate' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setMode('annotate')}
            >
              Annotate
            </Button>
          </div>

          {mode === 'annotate' && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-textPrimary">Tool:</span>
              <Button
                variant={annotationType === 'comment' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setAnnotationType('comment')}
                className="flex items-center gap-1"
              >
                <MessageSquare className="w-3 h-3" />
                Comment
              </Button>
              <Button
                variant={annotationType === 'draw' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setAnnotationType('draw')}
                className="flex items-center gap-1"
              >
                <Pen className="w-3 h-3" />
                Draw
              </Button>
              <Button
                variant={annotationType === 'highlight' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setAnnotationType('highlight')}
                className="flex items-center gap-1"
              >
                <Square className="w-3 h-3" />
                Highlight
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Annotation Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-4">
            <div
              ref={containerRef}
              className="relative bg-gray-100 rounded-lg overflow-hidden"
              style={{ minHeight: '600px' }}
            >
              {/* Mock Website Preview */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 p-8">
                <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Sample Website</h2>
                  <p className="text-gray-600 mb-6">
                    This is a mockup of the website content. Click anywhere while in annotate mode to add feedback.
                  </p>
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <div className="h-10 bg-primary rounded px-6 flex items-center">
                      <span className="text-white text-sm font-medium">Primary Button</span>
                    </div>
                    <div className="h-10 border border-gray-300 rounded px-6 flex items-center">
                      <span className="text-gray-700 text-sm font-medium">Secondary Button</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Annotation Canvas */}
              <canvas
                ref={canvasRef}
                className={`absolute inset-0 w-full h-full ${mode === 'annotate' ? 'cursor-crosshair' : 'cursor-default'}`}
                width={800}
                height={600}
                onClick={handleCanvasClick}
              />

              {/* Existing Annotations */}
              {projectAnnotations.map(annotation => {
                const [x, y] = annotation.coordinates.split(',').map(Number)
                return (
                  <div
                    key={annotation.annotationId}
                    className="annotation-point"
                    style={{ left: x, top: y }}
                    title={annotation.comment}
                  />
                )
              })}

              {/* Active Annotation */}
              {activeAnnotation && (
                <div
                  className="annotation-point"
                  style={{ left: activeAnnotation.x, top: activeAnnotation.y }}
                />
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Active Annotation Form */}
          {activeAnnotation && (
            <Card className="p-4">
              <h3 className="font-semibold text-textPrimary mb-4">Add Annotation</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-textPrimary mb-2 block">
                    Type: {activeAnnotation.type}
                  </label>
                  <p className="text-xs text-textSecondary">
                    Position: ({activeAnnotation.x}, {activeAnnotation.y})
                  </p>
                </div>
                
                <Textarea
                  label="Comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe the issue or feedback..."
                  rows={4}
                />
                
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    onClick={handleSaveAnnotation}
                    disabled={!comment.trim()}
                    className="flex items-center gap-1 flex-1"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancelAnnotation}
                    className="flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Instructions */}
          <Card className="p-4">
            <h3 className="font-semibold text-textPrimary mb-3">Instructions</h3>
            <div className="space-y-2 text-sm text-textSecondary">
              <p>1. Switch to "Annotate" mode</p>
              <p>2. Select a tool (Comment, Draw, or Highlight)</p>
              <p>3. Click anywhere on the preview to add feedback</p>
              <p>4. Add your comment and save</p>
              <p>5. View existing annotations as blue dots</p>
            </div>
          </Card>

          {/* Existing Annotations List */}
          <Card className="p-4">
            <h3 className="font-semibold text-textPrimary mb-3">
              Annotations ({projectAnnotations.length})
            </h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {projectAnnotations.map(annotation => {
                const user = data.users.find(u => u.userId === annotation.userId)
                return (
                  <div key={annotation.annotationId} className="text-sm border-l-2 border-primary pl-3">
                    <p className="font-medium text-textPrimary">{user?.name}</p>
                    <p className="text-textSecondary line-clamp-2">{annotation.comment}</p>
                    <p className="text-xs text-textSecondary mt-1">
                      {new Date(annotation.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AnnotationInterface