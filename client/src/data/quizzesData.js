/**
 * Quizzes and question banks for student learning
 * All questions have verified correct options and educational explanations
 */

export const quizzesData = [
  {
    quiz: {
      title: 'India General Knowledge Master Quiz',
      slug: 'india-gk-master-quiz',
      category: 'general',
      difficulty: 'beginner',
      description: 'Test your foundational knowledge regarding India’s administrative structure, national symbols, capitals, and key national facts.',
      timeLimitMinutes: 10,
    },
    questions: [
      {
        question: 'How many States and Union Territories does India currently comprise?',
        options: ['29 States and 7 Union Territories', '28 States and 8 Union Territories', '28 States and 9 Union Territories', '30 States and 8 Union Territories'],
        correctOptionIndex: 1,
        explanation: 'Following the Jammu and Kashmir Reorganisation Act 2019 and the merger of Daman & Diu with Dadra & Nagar Haveli in 2020, India has exactly 28 States and 8 Union Territories.',
        source: { title: 'Constitution of India, First Schedule', url: 'https://legislative.gov.in/constitution-of-india' },
      },
      {
        question: 'Which is the largest state in India by land area?',
        options: ['Madhya Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Rajasthan'],
        correctOptionIndex: 3,
        explanation: 'Rajasthan is India’s largest state by land area, covering approximately 342,239 square kilometers, which accounts for about 10.4% of India’s total geographic area.',
        source: { title: 'Survey of India', url: 'https://surveyofindia.gov.in' },
      },
      {
        question: 'Which Indian city is celebrated as the "Silicon Valley of India"?',
        options: ['Hyderabad', 'Pune', 'Bengaluru', 'Gurugram'],
        correctOptionIndex: 2,
        explanation: 'Bengaluru (capital of Karnataka) is widely known as the Silicon Valley of India due to its status as the nation’s leading information technology exporter and startup ecosystem.',
        source: { title: 'Department of Electronics & IT', url: 'https://meity.gov.in' },
      },
      {
        question: 'What is the national aquatic animal of India?',
        options: ['Ganges River Dolphin', 'Olive Ridley Turtle', 'Gharial', 'Dugong'],
        correctOptionIndex: 0,
        explanation: 'The Ganges River Dolphin (Platanista gangetica) was declared the National Aquatic Animal of India in 2009 to protect this endangered freshwater species.',
        source: { title: 'Ministry of Environment, Forest and Climate Change', url: 'https://moef.gov.in' },
      },
      {
        question: 'Which Union Territory is shared as the joint capital of both Punjab and Haryana?',
        options: ['Delhi', 'Chandigarh', 'Shimla', 'Puducherry'],
        correctOptionIndex: 1,
        explanation: 'Chandigarh is a Union Territory that serves as the joint capital of both Punjab and Haryana, designed by Le Corbusier in the 1950s.',
        source: { title: 'Chandigarh Administration', url: 'https://chandigarh.gov.in' },
      },
    ],
  },
  {
    quiz: {
      title: 'Indian Geography & Rivers Quiz',
      slug: 'indian-geography-rivers',
      category: 'geography',
      difficulty: 'intermediate',
      description: 'Explore the major river systems, mountain ranges, highest peaks, and geographical formations across the subcontinent.',
      timeLimitMinutes: 10,
    },
    questions: [
      {
        question: 'Which river is known as the "Dakshin Ganga" (Ganga of the South) due to its extensive basin and cultural reverence?',
        options: ['Krishna', 'Cauvery (Kaveri)', 'Godavari', 'Narmada'],
        correctOptionIndex: 2,
        explanation: 'The Godavari River is known as Dakshin Ganga (or Vridha Ganga) because it is the second-longest river in India after the Ganga and the longest river in peninsular India.',
        source: { title: 'Central Water Commission', url: 'https://cwc.gov.in' },
      },
      {
        question: 'What is the highest mountain peak located entirely within the territory of India?',
        options: ['Kangchenjunga', 'Nanda Devi', 'Kamet', 'Anamudi'],
        correctOptionIndex: 1,
        explanation: 'Nanda Devi (7,816 meters), situated in the Chamoli district of Uttarakhand, is the highest mountain peak located completely within Indian borders. (Kangchenjunga straddles the border with Nepal).',
        source: { title: 'Survey of India', url: 'https://surveyofindia.gov.in' },
      },
      {
        question: 'Which state in India possesses the longest coastline along the Arabian Sea?',
        options: ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Andhra Pradesh'],
        correctOptionIndex: 1,
        explanation: 'Gujarat has the longest mainland coastline in India, extending approximately 1,600 kilometers with the Gulf of Kutch and Gulf of Khambhat.',
        source: { title: 'Ministry of Ports, Shipping and Waterways', url: 'https://shipmin.gov.in' },
      },
      {
        question: 'At which confluence do the rivers Alaknanda and Bhagirathi meet to officially form the river Ganga?',
        options: ['Rudraprayag', 'Karnaprayag', 'Devprayag', 'Vishnuprayag'],
        correctOptionIndex: 2,
        explanation: 'At Devprayag in the Garhwal Himalayas of Uttarakhand, the Bhagirathi river and Alaknanda river converge, and downstream of this sacred sangam the stream is officially called the Ganga.',
        source: { title: 'National Mission for Clean Ganga', url: 'https://nmcg.nic.in' },
      },
      {
        question: 'Which is the largest brackish water coastal lagoon in Asia, famous for Irrawaddy dolphins and migratory birds?',
        options: ['Vembanad Lake', 'Chilika Lake', 'Pulicat Lake', 'Kolleru Lake'],
        correctOptionIndex: 1,
        explanation: 'Chilika Lake in Odisha is Asia’s largest brackish water lagoon, covering over 1,100 sq km during the monsoon season, designated India’s first Ramsar wetland site in 1981.',
        source: { title: 'Chilika Development Authority', url: 'https://chilika.com' },
      },
    ],
  },
  {
    quiz: {
      title: 'Cultural Heritage & Classical Dances of India',
      slug: 'cultural-heritage-dances',
      category: 'culture',
      difficulty: 'intermediate',
      description: 'Test your understanding of India’s eight classical dance forms, traditional music, and rich regional craft traditions.',
      timeLimitMinutes: 10,
    },
    questions: [
      {
        question: 'Which classical dance form originated in the temples of Tamil Nadu and is known for its crisp geometric footwork and expressive abhinaya?',
        options: ['Kathakali', 'Bharatanatyam', 'Kuchipudi', 'Odissi'],
        correctOptionIndex: 1,
        explanation: 'Bharatanatyam originated as a temple dance (Sadir) performed by Devadasis in Tamil Nadu, codified in Bharata Muni’s ancient treatise Natya Shastra.',
        source: { title: 'Sangeet Natak Akademi', url: 'https://sangeetnatak.gov.in' },
      },
      {
        question: 'In which state is the ancient art of "Madhubani / Mithila" painting traditionally practiced by women artists on plastered mud walls and handmade paper?',
        options: ['Odisha', 'Madhya Pradesh', 'Bihar', 'Rajasthan'],
        correctOptionIndex: 2,
        explanation: 'Madhubani painting originated in the Mithila region of Bihar, traditionally rendered with natural mineral dyes, twigs, and fingers depicting deities, nature, and weddings.',
        source: { title: 'Upendra Maharathi Shilp Anusandhan Sansthan', url: 'https://bihar.gov.in' },
      },
      {
        question: 'Which classical dance of Kerala is famous for its elaborate facial makeup (Chutti), towering headgear (Kireetam), and dramatic reenactments of epics?',
        options: ['Mohiniyattam', 'Kathakali', 'Theyyam', 'Chhau'],
        correctOptionIndex: 1,
        explanation: 'Kathakali is a classical dance-drama from Kerala known for its distinct stylized makeup, where green face paint (Paccha) represents noble characters and red beard (Chuvanna Thadi) represents evil.',
        source: { title: 'Kerala Kalamandalam', url: 'https://kalamandalam.ac.in' },
      },
      {
        question: 'The UNESCO-recognized "Kumbh Mela" is celebrated rotationally across four sacred river cities in India. Which is NOT one of these four cities?',
        options: ['Prayagraj', 'Haridwar', 'Ujjain', 'Varanasi'],
        correctOptionIndex: 3,
        explanation: 'The Kumbh Mela is held rotationally at four sacred sites: Prayagraj (Ganga-Yamuna-Saraswati sangam), Haridwar (Ganga), Ujjain (Shipra), and Nashik (Godavari). Varanasi is not one of the four Kumbh host cities.',
        source: { title: 'UNESCO Intangible Cultural Heritage - Kumbh Mela', url: 'https://ich.unesco.org' },
      },
      {
        question: 'Which Indian festival was inscribed in 2021 on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity for its open-air public art installations?',
        options: ['Durga Puja in Kolkata', 'Ganesh Chaturthi in Mumbai', 'Pushkar Camel Fair', 'Thrissur Pooram'],
        correctOptionIndex: 0,
        explanation: 'Durga Puja in Kolkata was inscribed on the UNESCO Intangible Cultural Heritage list in December 2021, recognized for transforming the city into a colossal public art gallery.',
        source: { title: 'UNESCO - Durga Puja in Kolkata', url: 'https://ich.unesco.org/en/RL/durga-puja-in-kolkata-00703' },
      },
    ],
  },
];
