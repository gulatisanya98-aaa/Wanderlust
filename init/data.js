const sampleListings = [
  {
    "title": "Pinewood Cabin with Mountain Views",
    "description": "Wake up to mist-covered peaks in this quiet wooden cabin. Enjoy morning chai on the balcony and curl up by the fireplace after a day on the trails.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
    },
    "price": 4800,
    "location": "Manali",
    "country": "India",
    "category": "Mountains",
    "geometry": {
      "type": "Point",
      "coordinates": [
        77.19,
        32.24
      ]
    }
  },
  {
    "title": "Sea Breeze Villa in Bali",
    "description": "Spend slow afternoons beside the coast at this airy tropical villa. Open the terrace doors to warm sea breezes and unwind in the shaded outdoor seating area.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 12500,
    "location": "Bali",
    "country": "Indonesia",
    "category": "Rooms",
    "geometry": {
      "type": "Point",
      "coordinates": [
        115.19,
        -8.41
      ]
    }
  },
  {
    "title": "The Jaipur Heritage Haveli",
    "description": "Discover a beautifully restored heritage home with carved doorways and a peaceful courtyard. Enjoy rooftop sunsets over the old city.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 6900,
    "location": "Jaipur",
    "country": "India",
    "category": "Castles",
    "geometry": {
      "type": "Point",
      "coordinates": [
        75.79,
        26.91
      ]
    }
  },
  {
    "title": "Lakeside Log Cabin",
    "description": "A cozy lakeside hideaway with wooden interiors and a private deck. Sip coffee by the water or spend the afternoon kayaking on the lake.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
    },
    "price": 9800,
    "location": "Lake Tahoe",
    "country": "United States",
    "category": "Mountains",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -120.03,
        39.1
      ]
    }
  },
  {
    "title": "Skyline Loft in Manhattan",
    "description": "An elegant city loft with tall windows, a bright living space and sweeping skyline views. Cafés and galleries are just a short walk away.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 14500,
    "location": "New York City",
    "country": "United States",
    "category": "Iconic Cities",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -74.01,
        40.71
      ]
    }
  },
  {
    "title": "Tuscany Vineyard Villa",
    "description": "A sunlit countryside villa tucked among rolling hills and vineyards. Dine outdoors and explore the villages along quiet winding roads.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
    },
    "price": 11200,
    "location": "Florence",
    "country": "Italy",
    "category": "Farms",
    "geometry": {
      "type": "Point",
      "coordinates": [
        11.26,
        43.77
      ]
    }
  },
  {
    "title": "Secluded Forest Treehouse",
    "description": "Sleep among the treetops in a rustic retreat surrounded by lush greenery. The wraparound deck is perfect for listening to birds at sunrise.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 6200,
    "location": "Portland",
    "country": "United States",
    "category": "Farms",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -122.68,
        45.52
      ]
    }
  },
  {
    "title": "Maldives Oceanfront Escape",
    "description": "An intimate island villa with a breezy terrace and views across the turquoise water. Spend the day swimming and watch the sunset from the shore.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 18500,
    "location": "Maldives",
    "country": "Maldives",
    "category": "Amazing Pools",
    "geometry": {
      "type": "Point",
      "coordinates": [
        73.51,
        4.18
      ]
    }
  },
  {
    "title": "Banff Alpine Hideaway",
    "description": "A warm mountain lodge framed by dramatic alpine scenery. Settle into the lounge after hiking and enjoy clear views of the peaks.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
    },
    "price": 10700,
    "location": "Banff",
    "country": "Canada",
    "category": "Mountains",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -115.57,
        51.18
      ]
    }
  },
  {
    "title": "Amsterdam Canal House",
    "description": "Stay in a charming historic canal-side home with tall windows and cozy interiors. Explore nearby bridges, museums and neighborhood bakeries.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 8900,
    "location": "Amsterdam",
    "country": "Netherlands",
    "category": "Iconic Cities",
    "geometry": {
      "type": "Point",
      "coordinates": [
        4.9,
        52.37
      ]
    }
  },
  {
    "title": "Scottish Castle Guesthouse",
    "description": "Discover a grand stone residence with historic details and serene countryside surroundings. Ideal for a peaceful weekend away.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 13400,
    "location": "Highlands",
    "country": "Scotland",
    "category": "Castles",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -4.22,
        57.48
      ]
    }
  },
  {
    "title": "Costa Rica Surfside Retreat",
    "description": "A relaxed beach house surrounded by tropical greenery. Walk to the shore for an early surf and return to a shaded terrace for lunch.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    "price": 7600,
    "location": "Puntarenas",
    "country": "Costa Rica",
    "category": "Rooms",
    "geometry": {
      "type": "Point",
      "coordinates": [
        -84.83,
        9.98
      ]
    }
  }
];

module.exports = { data: sampleListings };
