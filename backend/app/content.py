"""
Dummy content for the demo. Swap the client's real dishes, prices, photos and
NAP in here — nothing else in the backend needs to change.

Photo fields are intentionally None. The frontend renders a labelled placeholder
saying "replace with your actual photo" so nobody mistakes stock imagery for the
client's kitchen.
"""

RESTAURANT = {
    "name": "Mehfil by Kanwar",
    "tagline": "North Indian, cooked slowly.",
    # NAP — must match the Google Business Profile letter for letter.
    "address": {
        "street": "1st Floor, Rana House, 14 Park Road",
        "locality": "Hazratganj",
        "city": "Lucknow",
        "region": "Uttar Pradesh",
        "postal_code": "226001",
        "country": "IN",
    },
    "phone_display": "+91 98765 43210",
    "phone_dial": "+919876543210",
    "whatsapp": "919876543210",
    "email": "reserve@mehfilbykanwar.example",
    "geo": {"lat": 26.8467, "lng": 80.9462},
    "price_range": "₹₹₹₹",
    "cuisine": ["North Indian", "Awadhi", "Fine Dining"],
    "hours": [
        {"day": "Monday", "opens": "19:00", "closes": "23:30"},
        {"day": "Tuesday", "opens": "19:00", "closes": "23:30"},
        {"day": "Wednesday", "opens": "19:00", "closes": "23:30"},
        {"day": "Thursday", "opens": "19:00", "closes": "23:30"},
        {"day": "Friday", "opens": "19:00", "closes": "00:30"},
        {"day": "Saturday", "opens": "12:30", "closes": "00:30"},
        {"day": "Sunday", "opens": "12:30", "closes": "23:30"},
    ],
    "dress_code": "Smart formal. No shorts or sportswear after 7 pm.",
    "parking": "Valet at the Park Road entrance. Complimentary for diners.",
    "payments": ["UPI", "PhonePe", "Google Pay", "Card", "Cash"],
}

MENU_SECTIONS = [
    {
        "id": "small-plates",
        "title": "Small plates",
        "note": "Served as they leave the kitchen.",
        "items": [
            {
                "name": "Gilafi seekh",
                "description": "Minced lamb, cracked pepper, wrapped in capsicum and onion.",
                "price": 780,
                "diet": "non-veg",
                "signature": True,
                "photo": "/gilafi-seekh.webp",
            },
            {
                "name": "Kathal ke gilawat",
                "description": "Jackfruit ground fine, cooked on a slow tawa in ghee.",
                "price": 640,
                "diet": "veg",
                "signature": True,
                "photo": "/kathal-ke-gilawat.webp",
            },
            {
                "name": "Bharwan aloo",
                "description": "Baby potatoes, khoya and raisin filling, kasundi on the side.",
                "price": 560,
                "diet": "jain",
                "signature": False,
                "photo": "/bharwan-aloo.webp",
            },
            {
                "name": "Kaleji do pyaza",
                "description": "Lamb liver, brown onion, a squeeze of lime.",
                "price": 720,
                "diet": "non-veg",
                "signature": False,
                "photo": "/kaleji-do-pyaza.webp",
            },
        ],
    },
    {
        "id": "tandoor",
        "title": "Tandoor",
        "note": "Charcoal only. Nothing leaves the pit early.",
        "items": [
            {
                "name": "Kakori kebab",
                "description": "Sixteen spices, ground four times, finished on a skewer.",
                "price": 940,
                "diet": "non-veg",
                "signature": True,
                "photo": "/kakori-kebab.webp",
            },
            {
                "name": "Murgh malai tikka",
                "description": "Cream, cheese, green cardamom. Twelve hours in the marinade.",
                "price": 860,
                "diet": "non-veg",
                "signature": False,
                "photo": "/murgh-malai-tikka.webp",
            },
            {
                "name": "Tandoori bharwan khumb",
                "description": "Button mushrooms filled with paneer and walnut.",
                "price": 690,
                "diet": "veg",
                "signature": False,
                "photo": "/tandoori-bharwan-khumb.webp",
            },
            {
                "name": "Tandoori jhinga",
                "description": "Tiger prawns, ajwain, mustard oil.",
                "price": 1180,
                "diet": "non-veg",
                "signature": True,
                "photo": "/tandoori-jhinga.webp",
            },
        ],
    },
    {
        "id": "curries",
        "title": "Curries",
        "note": "Portions are for sharing.",
        "items": [
            {
                "name": "Nihari gosht",
                "description": "Slow-cooked overnight. Marrow, ginger, warm spice.",
                "price": 1120,
                "diet": "non-veg",
                "signature": True,
                "photo": "/nihari-gosht.webp",
            },
            {
                "name": "Dal Mehfil",
                "description": "Black lentils, twenty-four hours on low heat, finished with butter.",
                "price": 620,
                "diet": "veg",
                "signature": True,
                "photo": "/dal-mehfil.webp",
            },
            {
                "name": "Subz miloni",
                "description": "Seasonal vegetables, cashew gravy, no onion or garlic.",
                "price": 680,
                "diet": "jain",
                "signature": False,
                "photo": "/subz-miloni.webp",
            },
            {
                "name": "Murgh korma",
                "description": "Yoghurt, almond, mace. The gravy is thickened without cream.",
                "price": 890,
                "diet": "non-veg",
                "signature": False,
                "photo": "/murgh-korma.webp",
            },
            {
                "name": "Paneer pasanda",
                "description": "Stuffed paneer, tomato and fenugreek.",
                "price": 740,
                "diet": "veg",
                "signature": False,
                "photo": "/paneer-pasanda.webp",
            },
        ],
    },
    {
        "id": "breads",
        "title": "Breads",
        "note": "Baked to order.",
        "items": [
            {
                "name": "Sheermal",
                "description": "Saffron, milk, a little sugar. Made in-house each evening.",
                "price": 180,
                "diet": "veg",
                "signature": False,
                "photo": "/sheermal.webp",
            },
            {
                "name": "Warqi paratha",
                "description": "Laminated, forty layers.",
                "price": 200,
                "diet": "veg",
                "signature": False,
                "photo": "/warqi-paratha.webp",
            },
            {
                "name": "Taftan",
                "description": "Fennel and cardamom, brushed with ghee.",
                "price": 190,
                "diet": "veg",
                "signature": False,
                "photo": "/taftan.webp",
            },
        ],
    },
    {
        "id": "desserts",
        "title": "Desserts",
        "note": "",
        "items": [
            {
                "name": "Shahi tukda",
                "description": "Fried bread, reduced milk, pistachio.",
                "price": 420,
                "diet": "veg",
                "signature": True,
                "photo": "/shahi-tukda.webp",
            },
            {
                "name": "Makhan malai",
                "description": "Winter only. Set overnight under dew, dusted with saffron.",
                "price": 460,
                "diet": "veg",
                "signature": False,
                "photo": "/makhan-malai.webp",
            },
            {
                "name": "Kulfi falooda",
                "description": "Khoya kulfi, rose, vermicelli.",
                "price": 380,
                "diet": "veg",
                "signature": False,
                "photo": "/kulfi-falooda.webp",
            },
        ],
    },
]

TASTING_MENU = [
    {
        "course": 1,
        "name": "Shorba",
        "line": "The kitchen's first test every evening. If the shorba is right, the night is right.",
    },
    {
        "course": 2,
        "name": "Kathal ke gilawat",
        "line": "Kanwar's grandmother cooked this for guests who did not eat meat. It stayed.",
    },
    {
        "course": 3,
        "name": "Kakori kebab",
        "line": "Ground four times so it can be eaten without teeth. That was the original point.",
    },
    {
        "course": 4,
        "name": "Tandoori jhinga",
        "line": "Mustard oil is heated until it stops smoking. Anything less and the prawn tastes raw.",
    },
    {
        "course": 5,
        "name": "Nihari gosht",
        "line": "Started at four in the afternoon for a table that sits at nine.",
    },
    {
        "course": 6,
        "name": "Sheermal and dal Mehfil",
        "line": "The two things the kitchen refuses to shorten.",
    },
    {
        "course": 7,
        "name": "Shahi tukda",
        "line": "Sweet, then a small cup of kahwa. The meal ends where it should.",
    },
]

PRIVATE_DINING = {
    "intro": "Two rooms, both off the main floor, both with their own service.",
    "rooms": [
        {
            "id": "baithak",
            "name": "The Baithak",
            "seated": 14,
            "standing": 22,
            "minimum_spend": 45000,
            "note": "Low seating, one long table, doors that close.",
            "photo": "/baithak-room.webp",
        },
        {
            "id": "durbar",
            "name": "The Durbar",
            "seated": 32,
            "standing": 60,
            "minimum_spend": 110000,
            "note": "Full room hire with a projector and a separate entrance.",
            "photo": "/durbar-room.webp",
        },
    ],
    "included": [
        "A dedicated host for the evening",
        "Set menu planned with the chef, ten days ahead",
        "Valet parking for every guest",
        "Cake cutting and printed menus at no charge",
    ],
}

REVIEWS = [
    {
        "author": "Ritika S.",
        "rating": 5,
        "when": "2 weeks ago",
        "text": "Took my parents for their anniversary. The nihari is the reason we will go back.",
    },
    {
        "author": "Abhinav M.",
        "rating": 5,
        "when": "1 month ago",
        "text": "Booked the Baithak for a client dinner. Quiet enough to actually talk.",
    },
    {
        "author": "Farah Q.",
        "rating": 4,
        "when": "1 month ago",
        "text": "Service is unhurried in a good way. Ask for the tasting menu.",
    },
]
