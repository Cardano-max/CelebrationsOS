// Mock vendor data with trust & credibility fields
export const mockVendors = [
    {
        id: 1,
        brand_name: "Royal Decorators",
        category: "Decorator",
        subcategory: "Wedding Decoration",
        city: "Mumbai",
        area: "Andheri",
        rating: 4.9,
        reviews_count: 234,
        price_starting: 25000,
        price_range: "₹25K - ₹2L",
        experience: {
            years_in_business: 12,
            total_events_completed: 450,
            specialization_events: ["Wedding", "Engagement", "Anniversary"],
            avg_events_per_month: 8
        },
        verification: {
            gst_verified: true,
            gst_number: "27AABCT1234A1Z5",
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 12,
            members: [
                { name: "Rajesh Kumar", role: "Lead Decorator", experience: 15, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
                { name: "Priya Sharma", role: "Floral Designer", experience: 8, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
                { name: "Amit Patel", role: "Lighting Expert", experience: 10, photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
            "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400",
            "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400",
            "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
            "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400",
            "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400"
        ],
        reviews: [
            { user: "Priya & Rahul", event: "Wedding", city: "Mumbai", rating: 5, text: "Absolutely stunning decoration! Exceeded our expectations.", verified: true, images: [] },
            { user: "Sneha Gupta", event: "Anniversary", city: "Mumbai", rating: 5, text: "Very professional team. Arrived on time and the setup was perfect.", verified: true, images: [] },
            { user: "Vikram Singh", event: "Engagement", city: "Pune", rating: 4, text: "Great work, minor delays but overall happy.", verified: true, images: [] }
        ],
        social: {
            instagram: "@royaldecorators",
            facebook: "RoyalDecoratorsOfficial",
            youtube: null,
            google_business: "4.8",
            website: "www.royaldecorators.in"
        },
        business_handler: {
            owner_name: "Rajesh Kumar",
            handled_by: "owner",
            contact_person: "Rajesh Kumar",
            working_hours: "9 AM - 9 PM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: true,
            emergency_support: true
        },
        packages: [
            { name: "Basic", price: 25000, description: "Simple elegant decoration for small gatherings" },
            { name: "Premium", price: 75000, description: "Full stage + mandap decoration with flowers" },
            { name: "Royal", price: 150000, description: "Complete venue transformation with premium elements" }
        ],
        badges: ["Top Rated", "Premium Partner"],
        featured: true,
        cover_image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
    },
    {
        id: 2,
        brand_name: "Click Perfect Studios",
        category: "Photographer",
        subcategory: "Wedding Photography",
        city: "Delhi",
        area: "Connaught Place",
        rating: 4.8,
        reviews_count: 189,
        price_starting: 35000,
        price_range: "₹35K - ₹3L",
        experience: {
            years_in_business: 8,
            total_events_completed: 320,
            specialization_events: ["Wedding", "Pre-Wedding", "Birthday"],
            avg_events_per_month: 6
        },
        verification: {
            gst_verified: true,
            gst_number: "07AABCT5678B2Z8",
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 8,
            members: [
                { name: "Aman Verma", role: "Lead Photographer", experience: 12, photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
                { name: "Neha Singh", role: "Candid Specialist", experience: 6, photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400",
            "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400",
            "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400",
            "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400"
        ],
        reviews: [
            { user: "Ananya & Rohit", event: "Wedding", city: "Delhi", rating: 5, text: "Amazing candid shots! They captured every emotion perfectly.", verified: true, images: [] },
            { user: "Meera Kapoor", event: "Pre-Wedding", city: "Gurgaon", rating: 5, text: "Very creative ideas and patient photographer.", verified: true, images: [] }
        ],
        social: {
            instagram: "@clickperfect",
            facebook: "ClickPerfectStudios",
            youtube: "ClickPerfectFilms",
            google_business: "4.7",
            website: "www.clickperfect.in"
        },
        business_handler: {
            owner_name: "Aman Verma",
            handled_by: "owner",
            contact_person: "Aman Verma",
            working_hours: "10 AM - 8 PM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: true,
            emergency_support: true
        },
        packages: [
            { name: "Essential", price: 35000, description: "4 hours coverage, 200+ edited photos" },
            { name: "Classic", price: 85000, description: "Full day coverage, album + edited photos" },
            { name: "Premium", price: 200000, description: "Multi-day coverage + cinematic video" }
        ],
        badges: ["Most Booked"],
        featured: true,
        cover_image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800"
    },
    {
        id: 3,
        brand_name: "Shahi Catering",
        category: "Caterer",
        subcategory: "Multi-Cuisine Catering",
        city: "Jaipur",
        area: "Malviya Nagar",
        rating: 4.7,
        reviews_count: 156,
        price_starting: 400,
        price_range: "₹400 - ₹1500 per plate",
        experience: {
            years_in_business: 20,
            total_events_completed: 800,
            specialization_events: ["Wedding", "Corporate", "Birthday"],
            avg_events_per_month: 12
        },
        verification: {
            gst_verified: true,
            gst_number: "08AABCS9876C3Z1",
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 35,
            members: [
                { name: "Chef Rajan", role: "Head Chef", experience: 25, photo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=100" },
                { name: "Suresh Mehra", role: "Operations Manager", experience: 15, photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1555244162-803834f70033?w=400",
            "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400"
        ],
        reviews: [
            { user: "Sharma Family", event: "Wedding", city: "Jaipur", rating: 5, text: "Delicious food! Guests couldn't stop praising the taste.", verified: true, images: [] }
        ],
        social: {
            instagram: "@shahicatering",
            facebook: "ShahiCateringJaipur",
            youtube: null,
            google_business: "4.6",
            website: null
        },
        business_handler: {
            owner_name: "Ramesh Shahi",
            handled_by: "manager",
            contact_person: "Suresh Mehra",
            working_hours: "8 AM - 10 PM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: false,
            emergency_support: true
        },
        packages: [
            { name: "Veg Classic", price: 400, description: "Per plate - 8 items" },
            { name: "Veg Premium", price: 700, description: "Per plate - 15 items" },
            { name: "Non-Veg Royal", price: 1200, description: "Per plate - 20+ items" }
        ],
        badges: ["Trusted Vendor"],
        featured: false,
        cover_image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800"
    },
    {
        id: 4,
        brand_name: "Balloon Magic",
        category: "Balloon Decorator",
        subcategory: "Birthday & Baby Shower",
        city: "Bangalore",
        area: "Koramangala",
        rating: 4.9,
        reviews_count: 312,
        price_starting: 5000,
        price_range: "₹5K - ₹50K",
        experience: {
            years_in_business: 6,
            total_events_completed: 850,
            specialization_events: ["Birthday", "Baby Shower", "Welcome Baby"],
            avg_events_per_month: 25
        },
        verification: {
            gst_verified: true,
            gst_number: "29AABCB1234D4Z2",
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 10,
            members: [
                { name: "Kavya Reddy", role: "Creative Director", experience: 8, photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400",
            "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400",
            "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400"
        ],
        reviews: [
            { user: "Deepika M", event: "Birthday", city: "Bangalore", rating: 5, text: "Unicorn theme was absolutely magical! My daughter loved it.", verified: true, images: [] },
            { user: "Ritu Agarwal", event: "Baby Shower", city: "Bangalore", rating: 5, text: "Beautiful pastel setup, everyone was impressed.", verified: true, images: [] }
        ],
        social: {
            instagram: "@balloonmagic.blr",
            facebook: "BalloonMagicBangalore",
            youtube: null,
            google_business: "4.9",
            website: "www.balloonmagic.in"
        },
        business_handler: {
            owner_name: "Kavya Reddy",
            handled_by: "owner",
            contact_person: "Kavya Reddy",
            working_hours: "9 AM - 7 PM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: true,
            emergency_support: true
        },
        packages: [
            { name: "Simple Joy", price: 5000, description: "Basic balloon arch + wall backdrop" },
            { name: "Party Ready", price: 15000, description: "Full room decoration with theme" },
            { name: "Grand Celebration", price: 35000, description: "Premium setup with props & lighting" }
        ],
        badges: ["Top Rated", "Most Booked"],
        featured: true,
        cover_image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800"
    },
    {
        id: 5,
        brand_name: "Mehndi by Kavita",
        category: "Mehndi Artist",
        subcategory: "Bridal Mehndi",
        city: "Ahmedabad",
        area: "Satellite",
        rating: 4.8,
        reviews_count: 423,
        price_starting: 5000,
        price_range: "₹5K - ₹25K",
        experience: {
            years_in_business: 15,
            total_events_completed: 1200,
            specialization_events: ["Wedding", "Engagement", "Karwa Chauth"],
            avg_events_per_month: 15
        },
        verification: {
            gst_verified: false,
            gst_number: null,
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 5,
            members: [
                { name: "Kavita Patel", role: "Lead Artist", experience: 15, photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1595907934866-4b22f6f4b7b9?w=400",
            "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400"
        ],
        reviews: [
            { user: "Neha Joshi", event: "Wedding", city: "Ahmedabad", rating: 5, text: "Intricate designs and very patient. Mehndi color was dark!", verified: true, images: [] }
        ],
        social: {
            instagram: "@mehndi.kavita",
            facebook: null,
            youtube: null,
            google_business: "4.7",
            website: null
        },
        business_handler: {
            owner_name: "Kavita Patel",
            handled_by: "owner",
            contact_person: "Kavita Patel",
            working_hours: "10 AM - 8 PM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: false,
            emergency_support: false
        },
        packages: [
            { name: "Hands Only", price: 5000, description: "Front & back of both hands" },
            { name: "Bridal Classic", price: 12000, description: "Hands + feet, traditional design" },
            { name: "Bridal Premium", price: 25000, description: "Full bridal mehndi with personalized elements" }
        ],
        badges: ["Experienced"],
        featured: false,
        cover_image: "https://images.unsplash.com/photo-1595907934866-4b22f6f4b7b9?w=800"
    },
    {
        id: 6,
        brand_name: "DJ Beats Entertainment",
        category: "DJ / Music",
        subcategory: "Wedding DJ",
        city: "Pune",
        area: "Kothrud",
        rating: 4.6,
        reviews_count: 178,
        price_starting: 15000,
        price_range: "₹15K - ₹1L",
        experience: {
            years_in_business: 10,
            total_events_completed: 500,
            specialization_events: ["Wedding", "Sangeet", "Corporate"],
            avg_events_per_month: 8
        },
        verification: {
            gst_verified: true,
            gst_number: "27AABCD5678E5Z3",
            pan_verified: true,
            phone_verified: true,
            whatsapp_verified: true,
            address_verified: true,
            bank_verified: true
        },
        team: {
            team_size: 6,
            members: [
                { name: "DJ Sunny", role: "Lead DJ", experience: 12, photo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100" }
            ]
        },
        gallery: [
            "https://images.unsplash.com/photo-1571266028243-3716f02d3571?w=400",
            "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400"
        ],
        reviews: [
            { user: "Mehta Family", event: "Sangeet", city: "Pune", rating: 5, text: "Amazing music and LED setup! Everyone danced all night.", verified: true, images: [] }
        ],
        social: {
            instagram: "@djbeatspune",
            facebook: "DJBeatsPune",
            youtube: "DJBeatsEntertainment",
            google_business: "4.5",
            website: "www.djbeats.in"
        },
        business_handler: {
            owner_name: "Sunny Khanna",
            handled_by: "owner",
            contact_person: "Sunny Khanna",
            working_hours: "12 PM - 12 AM"
        },
        assurance: {
            on_time_guarantee: true,
            replacement_policy: true,
            emergency_support: true
        },
        packages: [
            { name: "Basic Sound", price: 15000, description: "DJ + Sound system for 200 guests" },
            { name: "Party Package", price: 45000, description: "DJ + Sound + LED walls + Fog" },
            { name: "Grand Event", price: 100000, description: "Full setup with live instrumentals" }
        ],
        badges: [],
        featured: false,
        cover_image: "https://images.unsplash.com/photo-1571266028243-3716f02d3571?w=800"
    }
]

// Vendor categories
export const vendorCategories = [
    { id: 'all', name: 'All Vendors', emoji: '🎯' },
    { id: 'Decorator', name: 'Decorators', emoji: '🎨' },
    { id: 'Photographer', name: 'Photography', emoji: '📸' },
    { id: 'Caterer', name: 'Catering', emoji: '🍽️' },
    { id: 'Balloon Decorator', name: 'Balloon Decor', emoji: '🎈' },
    { id: 'Mehndi Artist', name: 'Mehndi', emoji: '👐' },
    { id: 'DJ / Music', name: 'DJ & Music', emoji: '🎵' },
    { id: 'Makeup Artist', name: 'Makeup', emoji: '💄' },
    { id: 'Videographer', name: 'Videography', emoji: '🎥' },
    { id: 'Invitation', name: 'Invitations', emoji: '💌' },
    { id: 'Cake', name: 'Cakes', emoji: '🎂' },
    { id: 'Pandit', name: 'Pandit Ji', emoji: '🙏' },
]

export default mockVendors
