export const ENQUIRY_URL = "https://delhiworldpublicschool.edchemy.com/enquiry.html";
export const PHONES = ["9611360631", "9611457761"];

// Primary navigation with mega-menu columns. `to` values are real routes.
export const NAV = [
  { label: "About Us", to: "/about-us", menu: [
    { h: "Institution", items: [
      ["Our Story", "/about-us/our-story"],
      ["Vision & Mission", "/about-us/vision-mission"],
      ["Management", "/about-us/management"],
      ["Academics", "/about-us/academics"],
    ]},
    { h: "Governance", items: [
      ["Life Trustee", "/about-us/life-trustee"],
      ["Advisory Council", "/about-us/advisory-council"],
    ]},
  ]},
  { label: "Academics", to: "/about-us/academics", menu: [
    { h: "Stages", items: [
      ["Pre-Primary", "/about-us/academics"],
      ["Primary", "/about-us/academics"],
      ["Middle School", "/about-us/academics"],
      ["Secondary", "/about-us/academics"],
    ]},
    { h: "Framework", items: [
      ["CBSE Curriculum", "/about-us/academics"],
      ["Teaching Methodology", "/about-us/academics"],
      ["Assessment System", "/about-us/academics"],
    ]},
  ]},
  { label: "Campus", to: "/campus", menu: [
    { h: "Learning Spaces", items: [
      ["Smart Classrooms", "/campus/smart-classrooms"],
      ["Science Labs", "/campus/science-labs"],
      ["Computer Lab", "/campus/computer-lab"],
      ["Mathematics Lab", "/campus/mathematics-lab"],
      ["Library", "/campus/library"],
    ]},
    { h: "Facilities", items: [
      ["Activity Rooms", "/campus/activity-rooms"],
      ["Sports", "/campus/sports"],
      ["Transport", "/campus/transport"],
      ["Safety", "/campus/safety"],
      ["Medical Room", "/campus/medical-room"],
    ]},
  ]},
  { label: "Student Life", to: "/student-life", menu: [
    { h: "Community", items: [
      ["Clubs", "/student-life/clubs"],
      ["House System", "/student-life/house-system"],
      ["Community Service", "/student-life/community-service"],
    ]},
    { h: "Arts & Movement", items: [
      ["Performing Arts", "/student-life/performing-arts"],
      ["Music & Dance", "/student-life/music-dance"],
      ["Yoga", "/student-life/yoga"],
    ]},
    { h: "Beyond Class", items: [
      ["Sports", "/student-life/sports"],
      ["Field Trips", "/student-life/field-trips"],
    ]},
  ]},
  { label: "Admissions", to: "/admissions", menu: [
    { h: "The Journey", items: [
      ["Admission Process", "/admissions/process"],
      ["Eligibility", "/admissions/eligibility"],
      ["Required Documents", "/admissions/documents"],
      ["Fee Structure", "/admissions/fee-structure"],
    ]},
    { h: "Get Started", items: [
      ["FAQs", "/admissions/faqs"],
      ["Contact Admissions", "/contact-us"],
    ]},
  ]},
  { label: "Discover Us", to: "/co-curricular", menu: [
    { h: "Explore", items: [
      ["Co-Curricular", "/co-curricular"],
      ["Kindergarten", "/kindergarten"],
      ["Events & News", "/events-news"],
      ["Achievements Gallery", "/achievements"],
    ]},
  ]},
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact-us" },
];

export const FOOTER_COLS = [
  { h: "About School", items: [
    ["Our Story", "/about-us/our-story"], ["Vision & Mission", "/about-us/vision-mission"],
    ["Management", "/about-us/management"], ["Life Trustee", "/about-us/life-trustee"],
  ]},
  { h: "Quick Links", items: [
    ["Home", "/"], ["About Us", "/about-us"], ["Campus", "/campus"],
    ["Student Life", "/student-life"], ["Gallery", "/gallery"], ["Events & News", "/events-news"],
  ]},
  { h: "Academics", items: [
    ["Curriculum", "/about-us/academics"], ["Kindergarten", "/kindergarten"],
    ["Co-Curricular", "/co-curricular"], ["Achievements", "/achievements"],
  ]},
  { h: "Admissions", items: [
    ["Admission Process", "/admissions/process"], ["Eligibility", "/admissions/eligibility"],
    ["Fee Structure", "/admissions/fee-structure"], ["FAQs", "/admissions/faqs"],
    ["Careers", "/careers"],
  ]},
];
