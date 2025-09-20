export const mockData = {
  users: [
    {
      userId: '1',
      name: 'John Smith',
      email: 'john@company.com',
      avatarUrl: '',
      subscriptionPlan: 'Pro'
    },
    {
      userId: '2',
      name: 'Sarah Johnson',
      email: 'sarah@company.com',
      avatarUrl: '',
      subscriptionPlan: 'Basic'
    },
    {
      userId: '3',
      name: 'Mike Chen',
      email: 'mike@company.com',
      avatarUrl: '',
      subscriptionPlan: 'Pro'
    }
  ],
  
  projects: [
    {
      projectId: '1',
      name: 'Company Website Redesign',
      url: 'https://company.com',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      projectId: '2',
      name: 'E-commerce Platform',
      url: 'https://shop.company.com',
      createdAt: '2024-01-20T14:30:00Z'
    },
    {
      projectId: '3',
      name: 'Mobile App Landing',
      url: 'https://app.company.com',
      createdAt: '2024-01-25T09:15:00Z'
    }
  ],
  
  annotations: [
    {
      annotationId: '1',
      projectId: '1',
      userId: '1',
      elementSelector: 'header .logo',
      comment: 'The logo appears too small on mobile devices. Consider increasing the size for better visibility.',
      type: 'text',
      coordinates: '150,80',
      status: 'To Do',
      createdAt: '2024-01-16T11:00:00Z',
      resolvedAt: null,
      assignedTo: '2'
    },
    {
      annotationId: '2',
      projectId: '1',
      userId: '2',
      elementSelector: '.hero-section .cta-button',
      comment: 'The call-to-action button needs more contrast. Current color makes it hard to read.',
      type: 'highlight',
      coordinates: '400,250',
      status: 'In Progress',
      createdAt: '2024-01-16T14:20:00Z',
      resolvedAt: null,
      assignedTo: '3'
    },
    {
      annotationId: '3',
      projectId: '1',
      userId: '3',
      elementSelector: 'footer .contact-info',
      comment: 'Contact information in footer is missing phone number. Please add it.',
      type: 'text',
      coordinates: '300,500',
      status: 'Resolved',
      createdAt: '2024-01-17T09:30:00Z',
      resolvedAt: '2024-01-18T16:45:00Z',
      assignedTo: '1'
    },
    {
      annotationId: '4',
      projectId: '2',
      userId: '1',
      elementSelector: '.product-grid .price',
      comment: 'Product prices are not clearly visible. Consider using a darker font or better background.',
      type: 'draw',
      coordinates: '220,180',
      status: 'To Do',
      createdAt: '2024-01-21T13:15:00Z',
      resolvedAt: null,
      assignedTo: null
    },
    {
      annotationId: '5',
      projectId: '2',
      userId: '2',
      elementSelector: '.checkout-button',
      comment: 'Checkout button should be more prominent. Maybe use the primary brand color.',
      type: 'highlight',
      coordinates: '350,320',
      status: 'In Progress',
      createdAt: '2024-01-22T10:45:00Z',
      resolvedAt: null,
      assignedTo: '3'
    },
    {
      annotationId: '6',
      projectId: '3',
      userId: '3',
      elementSelector: '.feature-list',
      comment: 'Feature list is too long. Consider highlighting top 3-4 features instead.',
      type: 'text',
      coordinates: '280,200',
      status: "Won't Fix",
      createdAt: '2024-01-26T15:20:00Z',
      resolvedAt: null,
      assignedTo: '1'
    }
  ],
  
  commentThreads: [
    {
      threadId: '1',
      annotationId: '1',
      createdAt: '2024-01-16T11:05:00Z'
    },
    {
      threadId: '2',
      annotationId: '2',
      createdAt: '2024-01-16T14:25:00Z'
    }
  ],
  
  comments: [
    {
      commentId: '1',
      threadId: '1',
      userId: '2',
      content: 'Agreed! I noticed this issue too. Should we increase it by 20% or more?',
      createdAt: '2024-01-16T11:30:00Z'
    },
    {
      commentId: '2',
      threadId: '1',
      userId: '1',
      content: 'I think 25% increase would be perfect. Let me create a mockup.',
      createdAt: '2024-01-16T12:00:00Z'
    },
    {
      commentId: '3',
      threadId: '2',
      userId: '3',
      content: 'Working on this now. Will test with different contrast ratios.',
      createdAt: '2024-01-16T15:00:00Z'
    }
  ]
}