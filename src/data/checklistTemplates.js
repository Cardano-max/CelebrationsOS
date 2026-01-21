// Checklist templates for different event types
export const checklistTemplates = {
    wedding: {
        name: "Wedding",
        emoji: "💒",
        categories: [
            {
                name: "Pre-Wedding",
                tasks: [
                    { id: 'w1', name: 'Finalize wedding date', priority: 'high', days_before: 180 },
                    { id: 'w2', name: 'Set wedding budget', priority: 'high', days_before: 180 },
                    { id: 'w3', name: 'Create guest list', priority: 'high', days_before: 150 },
                    { id: 'w4', name: 'Book wedding venue', priority: 'high', days_before: 120 },
                    { id: 'w5', name: 'Book photographer & videographer', priority: 'high', days_before: 90 },
                    { id: 'w6', name: 'Book decorator', priority: 'high', days_before: 90 },
                    { id: 'w7', name: 'Book caterer', priority: 'high', days_before: 90 },
                    { id: 'w8', name: 'Order wedding invitations', priority: 'medium', days_before: 60 },
                    { id: 'w9', name: 'Book mehndi artist', priority: 'medium', days_before: 60 },
                    { id: 'w10', name: 'Book makeup artist', priority: 'medium', days_before: 60 },
                ]
            },
            {
                name: "Attire & Jewelry",
                tasks: [
                    { id: 'w11', name: 'Shop for bridal lehenga', priority: 'high', days_before: 90 },
                    { id: 'w12', name: 'Shop for groom sherwani', priority: 'high', days_before: 90 },
                    { id: 'w13', name: 'Buy wedding jewelry', priority: 'high', days_before: 60 },
                    { id: 'w14', name: 'Get outfits for family', priority: 'medium', days_before: 45 },
                    { id: 'w15', name: 'Bridal accessories', priority: 'medium', days_before: 30 },
                ]
            },
            {
                name: "Ceremonies",
                tasks: [
                    { id: 'w16', name: 'Plan Mehndi ceremony', priority: 'medium', days_before: 45 },
                    { id: 'w17', name: 'Plan Sangeet function', priority: 'medium', days_before: 45 },
                    { id: 'w18', name: 'Plan Haldi ceremony', priority: 'medium', days_before: 30 },
                    { id: 'w19', name: 'Book Pandit Ji', priority: 'high', days_before: 30 },
                    { id: 'w20', name: 'Arrange for wedding mandap', priority: 'high', days_before: 30 },
                ]
            },
            {
                name: "Final Week",
                tasks: [
                    { id: 'w21', name: 'Confirm all vendor bookings', priority: 'high', days_before: 7 },
                    { id: 'w22', name: 'Final guest count to caterer', priority: 'high', days_before: 7 },
                    { id: 'w23', name: 'Prepare wedding kits', priority: 'medium', days_before: 5 },
                    { id: 'w24', name: 'Bridal makeup trial', priority: 'medium', days_before: 5 },
                    { id: 'w25', name: 'Pack for honeymoon', priority: 'low', days_before: 3 },
                ]
            }
        ]
    },
    birthday: {
        name: "Birthday",
        emoji: "🎂",
        categories: [
            {
                name: "Planning",
                tasks: [
                    { id: 'b1', name: 'Decide party theme', priority: 'high', days_before: 30 },
                    { id: 'b2', name: 'Set budget', priority: 'high', days_before: 30 },
                    { id: 'b3', name: 'Create guest list', priority: 'high', days_before: 21 },
                    { id: 'b4', name: 'Book venue (if needed)', priority: 'high', days_before: 21 },
                ]
            },
            {
                name: "Vendors",
                tasks: [
                    { id: 'b5', name: 'Book decorator', priority: 'high', days_before: 14 },
                    { id: 'b6', name: 'Order cake', priority: 'high', days_before: 7 },
                    { id: 'b7', name: 'Book photographer', priority: 'medium', days_before: 14 },
                    { id: 'b8', name: 'Arrange catering', priority: 'medium', days_before: 10 },
                    { id: 'b9', name: 'Book entertainment/games', priority: 'medium', days_before: 10 },
                ]
            },
            {
                name: "Invitations & Gifts",
                tasks: [
                    { id: 'b10', name: 'Send party invitations', priority: 'high', days_before: 14 },
                    { id: 'b11', name: 'Buy return gifts', priority: 'medium', days_before: 7 },
                    { id: 'b12', name: 'Collect RSVPs', priority: 'medium', days_before: 3 },
                ]
            },
            {
                name: "Party Day",
                tasks: [
                    { id: 'b13', name: 'Confirm all bookings', priority: 'high', days_before: 2 },
                    { id: 'b14', name: 'Set up decorations', priority: 'high', days_before: 0 },
                    { id: 'b15', name: 'Arrange food & drinks', priority: 'high', days_before: 0 },
                    { id: 'b16', name: 'Pick up cake', priority: 'high', days_before: 0 },
                ]
            }
        ]
    },
    baby_shower: {
        name: "Baby Shower",
        emoji: "👶",
        categories: [
            {
                name: "Planning",
                tasks: [
                    { id: 'bs1', name: 'Choose theme & colors', priority: 'high', days_before: 30 },
                    { id: 'bs2', name: 'Set budget', priority: 'high', days_before: 30 },
                    { id: 'bs3', name: 'Create guest list', priority: 'high', days_before: 21 },
                    { id: 'bs4', name: 'Select venue', priority: 'high', days_before: 21 },
                ]
            },
            {
                name: "Vendors",
                tasks: [
                    { id: 'bs5', name: 'Book decorator (balloons)', priority: 'high', days_before: 14 },
                    { id: 'bs6', name: 'Order cake', priority: 'high', days_before: 7 },
                    { id: 'bs7', name: 'Arrange catering', priority: 'medium', days_before: 10 },
                    { id: 'bs8', name: 'Book photographer', priority: 'medium', days_before: 10 },
                ]
            },
            {
                name: "Details",
                tasks: [
                    { id: 'bs9', name: 'Send invitations', priority: 'high', days_before: 14 },
                    { id: 'bs10', name: 'Plan baby shower games', priority: 'medium', days_before: 7 },
                    { id: 'bs11', name: 'Buy party favors', priority: 'medium', days_before: 7 },
                    { id: 'bs12', name: 'Create gift registry', priority: 'low', days_before: 14 },
                ]
            }
        ]
    },
    welcome_baby: {
        name: "Welcome Baby",
        emoji: "🍼",
        categories: [
            {
                name: "Preparation",
                tasks: [
                    { id: 'wb1', name: 'Choose naming ceremony date', priority: 'high', days_before: 21 },
                    { id: 'wb2', name: 'Set budget', priority: 'high', days_before: 21 },
                    { id: 'wb3', name: 'Create guest list', priority: 'high', days_before: 14 },
                    { id: 'wb4', name: 'Book Pandit Ji', priority: 'high', days_before: 14 },
                ]
            },
            {
                name: "Vendors",
                tasks: [
                    { id: 'wb5', name: 'Book decorator', priority: 'medium', days_before: 10 },
                    { id: 'wb6', name: 'Order sweets/mithai', priority: 'high', days_before: 5 },
                    { id: 'wb7', name: 'Arrange catering', priority: 'medium', days_before: 7 },
                    { id: 'wb8', name: 'Book photographer', priority: 'low', days_before: 7 },
                ]
            },
            {
                name: "Ceremony",
                tasks: [
                    { id: 'wb9', name: 'Prepare pooja items', priority: 'high', days_before: 3 },
                    { id: 'wb10', name: 'Buy baby outfit', priority: 'high', days_before: 7 },
                    { id: 'wb11', name: 'Send invitations', priority: 'medium', days_before: 10 },
                    { id: 'wb12', name: 'Arrange cradle/jhoola', priority: 'high', days_before: 3 },
                ]
            }
        ]
    },
    anniversary: {
        name: "Anniversary",
        emoji: "💑",
        categories: [
            {
                name: "Planning",
                tasks: [
                    { id: 'a1', name: 'Decide celebration style', priority: 'high', days_before: 21 },
                    { id: 'a2', name: 'Set budget', priority: 'high', days_before: 21 },
                    { id: 'a3', name: 'Create guest list', priority: 'medium', days_before: 14 },
                    { id: 'a4', name: 'Book venue', priority: 'high', days_before: 14 },
                ]
            },
            {
                name: "Arrangements",
                tasks: [
                    { id: 'a5', name: 'Book decorator', priority: 'medium', days_before: 10 },
                    { id: 'a6', name: 'Order cake', priority: 'high', days_before: 5 },
                    { id: 'a7', name: 'Arrange catering', priority: 'medium', days_before: 7 },
                    { id: 'a8', name: 'Buy anniversary gift', priority: 'high', days_before: 7 },
                    { id: 'a9', name: 'Plan surprise elements', priority: 'medium', days_before: 7 },
                ]
            }
        ]
    },
    engagement: {
        name: "Engagement",
        emoji: "💍",
        categories: [
            {
                name: "Pre-Planning",
                tasks: [
                    { id: 'e1', name: 'Finalize engagement date', priority: 'high', days_before: 60 },
                    { id: 'e2', name: 'Set budget', priority: 'high', days_before: 60 },
                    { id: 'e3', name: 'Create guest list', priority: 'high', days_before: 45 },
                    { id: 'e4', name: 'Book venue', priority: 'high', days_before: 45 },
                ]
            },
            {
                name: "Vendors",
                tasks: [
                    { id: 'e5', name: 'Book decorator', priority: 'high', days_before: 30 },
                    { id: 'e6', name: 'Book photographer', priority: 'high', days_before: 30 },
                    { id: 'e7', name: 'Arrange catering', priority: 'high', days_before: 21 },
                    { id: 'e8', name: 'Book makeup artist', priority: 'medium', days_before: 21 },
                ]
            },
            {
                name: "Ring & Outfits",
                tasks: [
                    { id: 'e9', name: 'Buy engagement rings', priority: 'high', days_before: 30 },
                    { id: 'e10', name: 'Shop for outfits', priority: 'high', days_before: 21 },
                    { id: 'e11', name: 'Send invitations', priority: 'high', days_before: 21 },
                ]
            }
        ]
    }
}

// Generate user's personalized checklist based on preferences
export function generateChecklist(eventType, eventDate, servicesRequired) {
    const template = checklistTemplates[eventType]
    if (!template) return []

    const today = new Date()
    const event = eventDate ? new Date(eventDate) : new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000)
    const daysUntilEvent = Math.ceil((event - today) / (1000 * 60 * 60 * 24))

    const checklist = []

    template.categories.forEach(category => {
        category.tasks.forEach(task => {
            // Filter tasks based on days until event
            if (task.days_before <= daysUntilEvent + 30) {
                const dueDate = new Date(event)
                dueDate.setDate(dueDate.getDate() - task.days_before)

                checklist.push({
                    ...task,
                    category: category.name,
                    status: 'pending',
                    due_date: dueDate.toISOString().split('T')[0],
                    assigned_to: null,
                    paid_by: null,
                    amount: null,
                    notes: ''
                })
            }
        })
    })

    return checklist.sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
}

export default checklistTemplates
