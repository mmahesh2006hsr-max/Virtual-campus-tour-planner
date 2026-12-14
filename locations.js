
const campusLocations = [
    {
        id: "entrance",
        name: "Alliance University",
        category: "Other",
        description: "University location shown on Google Maps.",
        lat: 12.7324385,
        lng: 77.7045552,
        connections: ["admin"]
    },
    {
        id: "engineering",
        name: "Engineering Block",
        category: "Academic",
        description: "Engineering academic building.",
        lat: 12.7335690,
        lng: 77.7069663,
        connections: ["admin", "learning"]
    },
    {
        id: "admin",
        name: "Administrative Block",
        category: "Facilities",
        description: "University administrative building.",
        lat: 12.7316613,
        lng: 77.7049278,
        connections: ["entrance", "engineering", "learning", "law"]
    },
    {
        id: "learning",
        name: "Learning Centre 1",
        category: "Academic",
        description: "Learning and academic centre.",
        lat: 12.7306621,
        lng: 77.7084046,
        connections: ["admin", "engineering", "law", "business"]
    },
    {
        id: "law",
        name: "Alliance School of Law",
        category: "Academic",
        description: "School of Law academic building.",
        lat: 12.7300262,
        lng: 77.7077630,
        connections: ["admin", "learning", "business"]
    },
    {
        id: "business",
        name: "Alliance School of Business",
        category: "Academic",
        description: "School of Business academic building.",
        lat: 12.7302180,
        lng: 77.7086736,
        connections: ["learning", "law", "residence"]
    },
    {
        id: "residence",
        name: "Hall of Residence 2",
        category: "Facilities",
        description: "Student residential building.",
        lat: 12.7272404,
        lng: 77.7083632,
        connections: ["business"]
    }
];
