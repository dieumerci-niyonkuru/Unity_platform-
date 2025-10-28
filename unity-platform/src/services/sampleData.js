// src/services/sampleData.js
export const sampleBusinesses = [
  {
    id: 1,
    name: "Kigali Tech Hub",
    category: "Technology",
    location: "Kigali, Rwanda",
    description: "Innovation center for tech startups and digital solutions. We connect local talent with global opportunities.",
    rating: 4.8,
    reviews: 124,
    founded: 2018,
    employees: "50-200",
    seeking: ["Investment", "Technical Partners", "Market Expansion"],
    contact: "contact@kigalitech.rw",
    website: "https://kigalitech.rw"
  },
  {
    id: 2,
    name: "Rwanda Coffee Exporters",
    category: "Agriculture",
    location: "Musanze, Rwanda",
    description: "Premium Rwandan coffee beans for international markets. Direct from farmers to your cup.",
    rating: 4.9,
    reviews: 89,
    founded: 2015,
    employees: "20-50",
    seeking: ["Export Partners", "Distribution", "Investment"],
    contact: "info@rwandacoffee.rw",
    website: "https://rwandacoffee.rw"
  },
  {
    id: 3,
    name: "Nyungwe Tours",
    category: "Tourism",
    location: "Nyungwe, Rwanda",
    description: "Eco-tourism and guided forest experiences. Sustainable tourism supporting local communities.",
    rating: 4.7,
    reviews: 67,
    founded: 2019,
    employees: "10-20",
    seeking: ["Tour Operators", "Marketing Partners", "Investors"],
    contact: "book@nyungwetours.rw",
    website: "https://nyungwetours.rw"
  },
  {
    id: 4,
    name: "Kigali Fashion House",
    category: "Manufacturing",
    location: "Kigali, Rwanda", 
    description: "Traditional and modern Rwandan fashion. Empowering local artisans and designers.",
    rating: 4.6,
    reviews: 45,
    founded: 2020,
    employees: "30-60",
    seeking: ["Retail Partners", "Export Opportunities", "Design Collaborations"],
    contact: "hello@kigalifashion.rw",
    website: "https://kigalifashion.rw"
  },
  {
    id: 5,
    name: "Green Energy Rwanda",
    category: "Energy",
    location: "Rubavu, Rwanda",
    description: "Solar energy solutions for homes and businesses. Powering Rwanda's green future.",
    rating: 4.8,
    reviews: 78,
    founded: 2017,
    employees: "40-80", 
    seeking: ["Technology Partners", "Investors", "Installation Partners"],
    contact: "power@greenenergy.rw",
    website: "https://greenenergy.rw"
  }
];

export const sampleJobs = [
  {
    id: 1,
    title: "Senior Software Developer",
    company: "Andela Rwanda",
    location: "Kigali, Rwanda",
    type: "Full-time",
    salary: "$3,000 - $5,000",
    remote: "Hybrid",
    skills: ["React", "Node.js", "AWS", "TypeScript", "MongoDB"],
    posted: "2 days ago",
    applicants: 25,
    description: "We're looking for a senior developer to lead our platform development and mentor junior developers.",
    requirements: ["5+ years experience", "Degree in Computer Science", "Team leadership experience"]
  },
  {
    id: 2,
    title: "Agriculture Project Manager", 
    company: "Rwanda Farmers Cooperative",
    location: "Musanze, Rwanda",
    type: "Full-time",
    salary: "$2,000 - $3,500",
    remote: "On-site",
    skills: ["Project Management", "Agriculture", "French", "Kinyarwanda", "Sustainability"],
    posted: "1 week ago",
    applicants: 12,
    description: "Manage agricultural projects and coordinate with local farmers to improve yields and market access.",
    requirements: ["3+ years project management", "Agriculture background", "Bilingual French/English"]
  },
  {
    id: 3,
    title: "Tourism Marketing Specialist",
    company: "Visit Rwanda", 
    location: "Kigali, Rwanda",
    type: "Contract",
    salary: "$1,500 - $2,500",
    remote: "Remote",
    skills: ["Digital Marketing", "Social Media", "Tourism", "English", "Content Creation"],
    posted: "3 days ago",
    applicants: 18,
    description: "Create compelling marketing content to promote Rwandan tourism to international audiences.",
    requirements: ["2+ years marketing experience", "Portfolio required", "Excellent writing skills"]
  },
  {
    id: 4,
    title: "Financial Analyst",
    company: "Bank of Kigali",
    location: "Kigali, Rwanda", 
    type: "Full-time",
    salary: "$2,500 - $4,000",
    remote: "Hybrid",
    skills: ["Financial Analysis", "Excel", "Data Modeling", "Reporting", "French"],
    posted: "5 days ago",
    applicants: 32,
    description: "Analyze financial data and market trends to support investment decisions and strategic planning.",
    requirements: ["CFA/CPA preferred", "3+ years banking experience", "Advanced Excel skills"]
  }
];
