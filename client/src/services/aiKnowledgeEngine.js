/**
 * Comprehensive Grounded Semantic Knowledge & NLP Engine for RashtraLink AI Guide
 * Accurately answers specific, comparative, and localized questions about India's
 * 28 States, 8 UTs, districts/cities (e.g. Panchkula, Gurugram, Varanasi),
 * landmarks, history, festivals, cuisines, personalities, and symbols.
 */

import { statesData } from '../data/statesData';
import { destinationsData } from '../data/destinationsData';
import { festivalsData } from '../data/festivalsData';
import { personalitiesData } from '../data/personalitiesData';
import { citiesData, findCityOrDistrict } from '../data/citiesData';

export const processAIQuery = (queryText) => {
  const query = (queryText || '').toLowerCase().trim();
  const sources = [];
  let responseText = '';

  if (!query) {
    return {
      message: 'Namaste! Please ask any question about India’s States, Union Territories, cities, historical monuments, festivals, cuisines, or geography.',
      sources: [],
      provider: 'RashtraLink Knowledge Base',
      isMock: true,
    };
  }

  // ================= 0. CONVERSATIONAL GREETINGS & CAPABILITIES =================
  if (
    query === 'hi' ||
    query === 'hello' ||
    query === 'hey' ||
    query === 'namaste' ||
    query === 'pranam' ||
    query.startsWith('hi ') ||
    query.startsWith('hello ') ||
    query.startsWith('hey ') ||
    query.includes('who are you') ||
    query.includes('what can you do') ||
    query.includes('help me')
  ) {
    sources.push({ title: 'National Overview of India', url: '/india' });
    sources.push({ title: 'Directory of All 36 States & UTs', url: '/states' });
    sources.push({ title: 'Explore Top Destinations', url: '/destinations' });

    return {
      message: `### 🙏 Namaste! Welcome to RashtraLink AI Guide

I am your intelligent cultural, geographical, and historical guide to India. I can answer specific and comprehensive questions about:

- 🏛️ **All 28 States & 8 Union Territories**: Capitals, history, literacy, official languages, and governance.
- 📍 **Cities & Districts**: Details of cities and districts like **Panchkula**, Gurugram, Kurukshetra, Varanasi, Amritsar, Kochi, Jaipur, and more.
- 🏰 **Monuments & UNESCO Heritage**: Taj Mahal, Red Fort, Hampi, Konark Sun Temple, Ajanta & Ellora caves.
- 🎉 **Festivals & Living Traditions**: Diwali, Hornbill, Bihu, Onam, Pushkar Camel Fair, Durga Puja.
- 🍛 **Gastronomy & Regional Cuisines**: Signature dishes, spices, and culinary heritage of every state.
- ⚖️ **State Comparisons**: Ask to compare any two states (e.g., *"Compare Kerala and Bihar"*).
- 🧭 **Travel Itineraries & Competitive Exam Facts**: Preparation notes for UPSC and State PSC exams.

**Try asking:**
- *"Details of Panchkula in Haryana"*
- *"What are the famous places to visit in Rajasthan?"*
- *"Tell me about the history of Chola dynasty"*
- *"Which state has the highest literacy rate?"*

How may I assist your exploration of India today?`,
      sources,
      provider: 'RashtraLink AI Guide',
      isMock: true,
    };
  }

  if (query === 'thank you' || query === 'thanks' || query.includes('dhanyawad') || query.includes('shukriya')) {
    return {
      message: `### 🙏 You're very welcome! (धन्यवाद!)

It is my pleasure to help you explore the incredible diversity, heritage, and geography of India. 

Feel free to ask more questions about any State, Union Territory, city, festival, or historic landmark whenever you wish. Happy exploring! 🇮🇳`,
      sources: [{ title: 'Explore States of India', url: '/states' }],
      provider: 'RashtraLink AI Guide',
      isMock: true,
    };
  }

  // ================= 1. NATIONAL SYMBOLS & CONSTITUTION =================
  if (
    query.includes('flag') ||
    query.includes('tiranga') ||
    query.includes('tricolour') ||
    query.includes('national emblem') ||
    query.includes('lion capital') ||
    query.includes('national anthem') ||
    query.includes('jana gana mana') ||
    query.includes('vande mataram') ||
    query.includes('national song') ||
    query.includes('national animal') ||
    query.includes('national bird') ||
    query.includes('national flower') ||
    query.includes('national tree') ||
    query.includes('national river') ||
    query.includes('national fruit') ||
    query.includes('preamble') ||
    query.includes('fundamental duties')
  ) {
    sources.push({ title: 'National Symbols & Constitutional Charters', url: '/india' });

    if (query.includes('flag') || query.includes('tiranga') || query.includes('tricolour')) {
      responseText = `### 🇮🇳 National Flag of India (Tiranga)
The National Flag of India is a horizontal tricolour of deep saffron (Kesari) at the top, white in the middle, and dark green at the bottom in equal proportion:
- **Saffron**: Represents courage, valor, and sacrifice.
- **White**: Symbolizes truth, peace, and purity.
- **Dark Green**: Represents fertility, growth, and auspiciousness of the land.
- **Ashoka Chakra**: A navy blue wheel with **24 spokes** at the center of the white band, adopted from the Lion Capital of Ashoka at Sarnath, symbolizing the eternal wheel of law (Dharma) and perpetual progress.
- **Design**: Created by freedom fighter Pingali Venkayya and officially adopted by the Constituent Assembly on **22 July 1947**. The ratio of the length to the height of the flag is **3:2**.`;
    } else if (query.includes('emblem') || query.includes('lion capital')) {
      responseText = `### 🏛️ State Emblem of India
The National Emblem is an adaptation of the **Lion Capital of Ashoka** at Sarnath, dating back to the 3rd century BCE:
- Features **four Asiatic lions** standing back-to-back, symbolizing power, courage, pride, and confidence.
- Mounted on an abacus with high-relief sculptures of an **elephant** (east), a **galloping horse** (south), a **bull** (west), and a **lion** (north), separated by intervening Dharma Chakras.
- Inscribed at the base in Devanagari script is the national motto: **"सत्यमेव जयते" (Satyameva Jayate)**, meaning *"Truth Alone Triumphs"*, derived from the sacred Mundaka Upanishad. Adopted on **26 January 1950**.`;
    } else if (query.includes('anthem') || query.includes('jana gana mana')) {
      responseText = `### 🎶 National Anthem: Jana Gana Mana
- **Composer**: Nobel Laureate **Gurudev Rabindranath Tagore**, originally in Bengali (*Bharoto Bhagyo Bidhata*).
- **Adoption**: Officially adopted by the Constituent Assembly on **24 January 1950**.
- **Duration**: The full version of the anthem consists of five stanzas; the playing time of the formal first stanza is approximately **52 seconds**.
- **First Sung**: 27 December 1911 at the Calcutta Session of the Indian National Congress.`;
    } else if (query.includes('song') || query.includes('vande mataram')) {
      responseText = `### 📜 National Song: Vande Mataram
- **Composer**: **Bankim Chandra Chattopadhyay** in Sanskrit in his 1882 historical novel *Anandamath*.
- **Historical Significance**: It served as the clarion call of inspiration during the Indian Independence struggle.
- **Status**: On **24 January 1950**, the Constituent Assembly gave *Vande Mataram* equal status with the National Anthem *Jana Gana Mana*.`;
    } else if (query.includes('animal') || query.includes('tiger')) {
      responseText = `### 🐅 National Animal: Royal Bengal Tiger (*Panthera tigris*)
- Declared the National Animal of India in May 1972 (replacing the lion) to signify unmatched grace, strength, agility, and power.
- **Project Tiger**: Launched on 1 April 1973 by the Government of India. Today, India is home to over **75% of the world’s wild tiger population** across 54 dedicated tiger reserves (including Jim Corbett, Ranthambore, Sundarbans, and Bandhavgarh).`;
    } else if (query.includes('bird') || query.includes('peacock')) {
      responseText = `### 🦚 National Bird: Indian Peacock (*Pavo cristatus*)
- Adopted as the National Bird in 1963 for its rich religious and cultural involvement in Indian traditions, and its widespread presence across the country.
- Features iridescent sapphire-blue plumage, a fan-shaped crest, and a magnificent tail of eye-spotted bronze-green feathers celebrated in classical music, dance, and poetry.`;
    } else if (query.includes('preamble')) {
      responseText = `### ⚖️ The Preamble to the Constitution of India
The Preamble is the introductory statement outlining the core philosophy and objectives of the Constitution:
> *"WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a **SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC** and to secure to all its citizens:
> - **JUSTICE**, social, economic and political;
> - **LIBERTY** of thought, expression, belief, faith and worship;
> - **EQUALITY** of status and of opportunity; and to promote among them all;
> - **FRATERNITY** assuring the dignity of the individual and the unity and integrity of the Nation..."*

- Adopted on **26 November 1949** by the Constituent Assembly, effective **26 January 1950** (celebrated as Republic Day).`;
    } else {
      responseText = `### 🇮🇳 Sacred National Symbols of the Republic of India
- **National Animal**: Royal Bengal Tiger (*Panthera tigris*)
- **National Bird**: Indian Peacock (*Pavo cristatus*)
- **National Flower**: Lotus (*Nelumbo nucifera*)
- **National Tree**: Indian Banyan (*Ficus benghalensis*)
- **National Fruit**: Mango (*Mangifera indica*)
- **National River**: Ganga (2,525 km)
- **National Heritage Animal**: Indian Elephant
- **National Aquatic Animal**: Ganges River Dolphin
- **National Currency Symbol**: Indian Rupee (₹), designed by D. Udaya Kumar.`;
    }

    return {
      message: responseText,
      sources,
      provider: 'RashtraLink Knowledge Synthesizer',
      isMock: true,
    };
  }

  // ================= 2. SUPERLATIVES & GENERAL TRIVIA =================
  if (
    query.includes('highest literacy') ||
    query.includes('most literate') ||
    query.includes('largest state') ||
    query.includes('smallest state') ||
    query.includes('most populous') ||
    query.includes('highest population') ||
    query.includes('least populous') ||
    query.includes('longest river') ||
    query.includes('highest peak') ||
    query.includes('wettest place') ||
    query.includes('oldest city') ||
    query.includes('how many states')
  ) {
    if (query.includes('highest literacy') || query.includes('most literate')) {
      sources.push({ title: 'Kerala State Profile', url: '/states/kerala' });
      sources.push({ title: 'Comparative Analytics Engine', url: '/compare?slugs=kerala,mizoram,goa' });
      return {
        message: `### 📚 Highest Literacy Rate in India: Kerala (94.0%)
According to the Census of India:
1. **Kerala** ranks **#1** with an official literacy rate of **94.0%** (Male: 96.1%, Female: 92.1%).
2. **Lakshadweep (UT)** ranks **#2** nationally with **91.85%**.
3. **Mizoram** ranks **#3** with **91.33%**.
4. **Goa** ranks **#4** with **88.70%**.

Kerala achieved near-universal literacy through pioneer social reforms, early missionary education, the historic *Kerala State Literacy Mission*, and sustained public investment in primary schooling and libraries.`,
        sources,
        provider: 'RashtraLink Knowledge Synthesizer',
        isMock: true,
      };
    }

    if (query.includes('largest state')) {
      sources.push({ title: 'Rajasthan State Profile', url: '/states/rajasthan' });
      sources.push({ title: 'Comparative Analytics Engine', url: '/compare?slugs=rajasthan,madhya-pradesh,maharashtra,uttar-pradesh' });
      return {
        message: `### 🗺️ Largest State in India by Land Area: Rajasthan
- **Rank #1**: **Rajasthan** spans **342,239 km²**, representing **10.4%** of India's total geographical area.
- **Rank #2**: **Madhya Pradesh** with **308,252 km²** (9.37%).
- **Rank #3**: **Maharashtra** with **307,713 km²** (9.36%).
- **Rank #4**: **Uttar Pradesh** with **240,928 km²** (7.33%).

Rajasthan encompasses the vast Thar Desert, the ancient Aravalli Range, and historic princely cities like Jaipur, Udaipur, Jodhpur, and Jaisalmer.`,
        sources,
        provider: 'RashtraLink Knowledge Synthesizer',
        isMock: true,
      };
    }

    if (query.includes('smallest state')) {
      sources.push({ title: 'Goa State Profile', url: '/states/goa' });
      return {
        message: `### 🏖️ Smallest State in India by Land Area: Goa
- **Goa** is India's smallest state by land area, covering just **3,702 km²**.
- Despite its small size, Goa boasts the highest GDP per capita among Indian states and an impressive literacy rate of **88.7%**.
- *(Note: Among Union Territories, **Lakshadweep** is the smallest with an area of just 32 km²).*`,
        sources,
        provider: 'RashtraLink Knowledge Synthesizer',
        isMock: true,
      };
    }

    if (query.includes('most populous') || query.includes('highest population')) {
      sources.push({ title: 'Uttar Pradesh State Profile', url: '/states/uttar-pradesh' });
      return {
        message: `### 👥 Most Populous State in India: Uttar Pradesh
- **Uttar Pradesh** is India's most populous state with an official Census population of over **199.8 million (19.98 Crore)**, accounting for ~16.5% of India's total population.
- If Uttar Pradesh were an independent country, it would be the fifth most populous nation in the world.
- It is located along the fertile alluvial plains of the Ganga and Yamuna river systems.`,
        sources,
        provider: 'RashtraLink Knowledge Synthesizer',
        isMock: true,
      };
    }

    if (query.includes('how many states')) {
      sources.push({ title: 'States & Union Territories Compendium', url: '/states' });
      return {
        message: `### 🇮🇳 States and Union Territories of India
The Republic of India is a constitutional union of **28 States** and **8 Union Territories (UTs)**:
- **Total Administrative Units**: 36
- **Latest State Created**: Telangana (formed on 2 June 2014 from Andhra Pradesh).
- **Recent UT Reorganizations**: 
  - In 2019, Jammu and Kashmir was bifurcated into two Union Territories: *Jammu & Kashmir* and *Ladakh*.
  - In 2020, *Dadra and Nagar Haveli* and *Daman and Diu* were merged into a single Union Territory.`,
        sources,
        provider: 'RashtraLink Knowledge Synthesizer',
        isMock: true,
      };
    }
  }

  // ================= 3. SIDE-BY-SIDE STATE COMPARISON =================
  if (query.includes('compare') || query.includes('vs') || query.includes('versus') || query.includes('difference between')) {
    const mentionedStates = statesData.filter(
      (s) => query.includes(s.name.toLowerCase()) || query.includes(s.slug)
    );

    if (mentionedStates.length >= 2) {
      const s1 = mentionedStates[0];
      const s2 = mentionedStates[1];

      sources.push({ title: `${s1.name} Profile`, url: `/states/${s1.slug}` });
      sources.push({ title: `${s2.name} Profile`, url: `/states/${s2.slug}` });
      sources.push({
        title: `Compare ${s1.name} vs ${s2.name}`,
        url: `/compare?slugs=${s1.slug},${s2.slug}`,
      });

      return {
        message: `### ⚖️ Side-by-Side Comparison: ${s1.name} vs ${s2.name}

| Feature / Metric | ${s1.name} | ${s2.name} |
| :--- | :--- | :--- |
| **Status & Region** | ${s1.type === 'union_territory' ? 'Union Territory' : 'State'} (${s1.region} India) | ${s2.type === 'union_territory' ? 'Union Territory' : 'State'} (${s2.region} India) |
| **Capital City** | ${s1.capital} | ${s2.capital} |
| **Literacy Rate** | **${s1.literacyRate}%** | **${s2.literacyRate}%** |
| **Geographical Area** | ${(s1.areaKm2 || 0).toLocaleString('en-IN')} km² | ${(s2.areaKm2 || 0).toLocaleString('en-IN')} km² |
| **Population** | ${(s1.population || 0).toLocaleString('en-IN')} | ${(s2.population || 0).toLocaleString('en-IN')} |
| **Official Languages** | ${(s1.officialLanguages || []).join(', ')} | ${(s2.officialLanguages || []).join(', ')} |
| **Dance & Arts** | ${(s1.culture?.danceForms || []).slice(0, 2).join(', ')} | ${(s2.culture?.danceForms || []).slice(0, 2).join(', ')} |
| **Signature Cuisine** | ${(s1.foodSummary?.signatureDishes || []).slice(0, 3).join(', ')} | ${(s2.foodSummary?.signatureDishes || []).slice(0, 3).join(', ')} |

#### Key Insights:
- **Literacy**: ${s1.literacyRate > s2.literacyRate ? `${s1.name} leads with ${s1.literacyRate}%` : `${s2.name} leads with ${s2.literacyRate}%`}.
- **Size**: ${s1.areaKm2 > s2.areaKm2 ? `${s1.name} has a larger territory (${(s1.areaKm2 || 0).toLocaleString('en-IN')} km²)` : `${s2.name} has a larger territory (${(s2.areaKm2 || 0).toLocaleString('en-IN')} km²)`}.
- **Economy**: Driven by ${(s1.economy?.majorIndustries || []).slice(0, 2).join(' and ')} in ${s1.name}; and ${(s2.economy?.majorIndustries || []).slice(0, 2).join(' and ')} in ${s2.name}.`,
        sources,
        provider: 'RashtraLink Comparative Engine',
        isMock: true,
      };
    }
  }

  // ================= 4. SPECIFIC CITY, DISTRICT & LOCALITY INQUIRIES (PRIORITY OVER STATE) =================
  // If the query mentions a specific city/district (e.g. "details of Panchkula in haryana", "about Panchkula", "Gurugram"),
  // we must answer with the rich, specific details of that city/district!
  const matchedCity = findCityOrDistrict(query);

  if (matchedCity) {
    sources.push({
      title: `${matchedCity.name} District Highlights`,
      url: `/states/${matchedCity.stateSlug}`,
    });
    sources.push({
      title: `${matchedCity.stateName} State Portal`,
      url: `/states/${matchedCity.stateSlug}`,
    });

    const attractionsList = (matchedCity.attractions || [])
      .map((a) => `- 🏛️ **${a.name}** (*${a.type}*): ${a.description}`)
      .join('\n');

    return {
      message: `### 📍 ${matchedCity.name} — ${matchedCity.type} (${matchedCity.stateName})

${matchedCity.overview}

- **District / Administration**: **${matchedCity.district}**, [${matchedCity.stateName}](/states/${matchedCity.stateSlug}) (${matchedCity.region})
- **Famous For**: ${matchedCity.famousFor}
${matchedCity.geography ? `- **Geography & Terrain**: ${matchedCity.geography}` : ''}
${matchedCity.bestTimeToVisit ? `- **Best Season to Visit**: ${matchedCity.bestTimeToVisit}` : ''}
${matchedCity.connectivity ? `- **Connectivity**: ${matchedCity.connectivity}` : ''}

#### 🌟 Key Landmarks, Attractions & Heritage in ${matchedCity.name}:
${attractionsList}

💡 **Regional Context**: ${matchedCity.name} is a key administrative and cultural center of **${matchedCity.stateName}**. To explore full state governance, economic data, or travel circuits, visit the [${matchedCity.stateName} Profile](/states/${matchedCity.stateSlug}).`,
      sources,
      provider: 'RashtraLink District & City Specialist',
      isMock: true,
    };
  }

  // ================= 5. DESTINATION & MONUMENT INQUIRIES =================
  const matchedDest = destinationsData.find(
    (d) =>
      query.includes(d.name.toLowerCase()) ||
      query.includes(d.slug) ||
      (d.city && query.includes(d.city.toLowerCase()))
  );

  if (matchedDest) {
    sources.push({ title: `${matchedDest.name} Guide`, url: `/destinations/${matchedDest.slug}` });
    sources.push({ title: `${matchedDest.stateName} State Archives`, url: `/states/${matchedDest.stateSlug}` });

    return {
      message: `### 🏛️ ${matchedDest.name} (${matchedDest.city}, ${matchedDest.stateName})
- **Category**: ${matchedDest.category || 'UNESCO World Heritage'}
- **Location**: ${matchedDest.city ? `${matchedDest.city}, ` : ''}${matchedDest.stateName}
- **Best Season to Visit**: ${matchedDest.bestSeason || 'October to March'}
- **UNESCO Recognition**: ${matchedDest.unescoStatus ? 'Official UNESCO World Heritage Site' : 'Protected National Monument'}

#### Architectural & Historical Overview:
${matchedDest.description}

#### Key Highlights & Landmarks:
${(matchedDest.highlights || ['Historic architecture', 'Cultural reverence', 'Iconic photography']).map((h) => `- **${h}**`).join('\n')}

💡 **Travel Tip**: Check local visiting guidelines, dress respectfully when visiting shrines, and consider visiting during early mornings or golden hour for the best photography.`,
      sources,
      provider: 'RashtraLink Landmark Specialist',
      isMock: true,
    };
  }

  // ================= 6. FESTIVAL INQUIRIES =================
  const matchedFest = festivalsData.find(
    (f) => query.includes(f.name.toLowerCase()) || query.includes(f.slug)
  );

  if (matchedFest) {
    sources.push({ title: `${matchedFest.name} Celebration Profile`, url: `/festivals/${matchedFest.slug}` });

    return {
      message: `### 🎉 ${matchedFest.name}
- **Region & States**: ${matchedFest.region} India (${matchedFest.stateSlugs ? matchedFest.stateSlugs.map(s => s.replace('-', ' ')).join(', ') : 'Pan-India'})
- **Typical Season/Timing**: ${matchedFest.typicalMonthOrSeason || 'Annual Calendar'}
- **Cultural Significance**: ${matchedFest.culturalSignificance || matchedFest.description}

#### Detailed Celebration & Traditions:
${matchedFest.description}

#### Signature Rituals & Customs:
${(matchedFest.traditions || ['Community feasts and processions', 'Traditional folk dance and sacred hymns', 'Exchanging sweets and blessings']).map((t) => `- ✓ ${t}`).join('\n')}`,
      sources,
      provider: 'RashtraLink Cultural Engine',
      isMock: true,
    };
  }

  // ================= 7. PERSONALITY INQUIRIES =================
  const matchedPerson = personalitiesData.find(
    (p) => query.includes(p.name.toLowerCase()) || query.includes(p.slug)
  );

  if (matchedPerson) {
    sources.push({ title: `${matchedPerson.name} Biography`, url: `/personalities/${matchedPerson.slug}` });
    sources.push({ title: `${matchedPerson.stateName} Archives`, url: `/states/${matchedPerson.stateSlug}` });

    return {
      message: `### 🌟 ${matchedPerson.name}
- **State Origin**: ${matchedPerson.stateName}
- **Field of Prominence**: ${matchedPerson.field}
- **Historical Era**: ${matchedPerson.era || 'Modern Era'}

#### Biography & Contributions:
${matchedPerson.shortBio}

#### Key Achievements & Enduring Legacy:
${(matchedPerson.achievements || ['Pioneering national contributions', 'Social and scientific leadership']).map((a) => `- ★ ${a}`).join('\n')}`,
      sources,
      provider: 'RashtraLink Luminaries Engine',
      isMock: true,
    };
  }

  // ================= 8. STATE OR UNION TERRITORY INQUIRIES =================
  const matchedState = statesData.find(
    (s) =>
      query.includes(s.name.toLowerCase()) ||
      query.includes(s.slug) ||
      (s.capital && query.includes(s.capital.toLowerCase()))
  );

  if (matchedState) {
    sources.push({ title: `${matchedState.name} Verified Profile`, url: `/states/${matchedState.slug}` });

    // A. Check if the user is asking about an unknown specific place/town in this state
    // e.g. "details of Bhiwani in Haryana", "where is Sonipat in Haryana"
    const placeMatch = query.match(/(?:details of|about|tell me about|information on|where is)\s+([a-z\s]+?)\s+(?:in|of|near)\s+/i);
    if (placeMatch && placeMatch[1]) {
      const specificSubject = placeMatch[1].trim();
      if (specificSubject !== matchedState.name.toLowerCase()) {
        return {
          message: `### 📍 Inquiry: ${specificSubject.toUpperCase()} in ${matchedState.name}

Regarding your inquiry about **"${specificSubject}"** in **${matchedState.name}**:

- **Parent State / Territory**: [${matchedState.name}](/states/${matchedState.slug}) (${matchedState.region} India)
- **State Capital**: ${matchedState.capital}
- **Administrative Region**: ${matchedState.region} India
- **Official Languages**: ${(matchedState.officialLanguages || []).join(', ')}

#### Regional & Administrative Context:
${matchedState.overview}

💡 **Database Note**: While hyper-localized ward and municipal records for **${specificSubject}** are currently being indexed, it falls directly under the administrative jurisdiction of **${matchedState.name}**. You can explore the full state directory, transport links, and district contacts on the [${matchedState.name} State Profile](/states/${matchedState.slug}).`,
          sources,
          provider: 'RashtraLink Knowledge Synthesizer',
          isMock: true,
        };
      }
    }

    // B. Places / Cities / Districts to visit in this State
    if (
      query.includes('places') ||
      query.includes('cities') ||
      query.includes('district') ||
      query.includes('visit') ||
      query.includes('attractions') ||
      query.includes('destinations') ||
      query.includes('tourism') ||
      query.includes('see')
    ) {
      const stateCities = citiesData.filter((c) => c.stateSlug === matchedState.slug);
      const stateDests = destinationsData.filter((d) => d.stateSlug === matchedState.slug);

      const cityHighlights = stateCities
        .map((c) => `- 🏙️ **${c.name}**: ${c.famousFor}`)
        .join('\n');

      const destHighlights = stateDests
        .map((d) => `- 🏞️ **${d.name}** (${d.city || matchedState.name}): ${d.highlights?.slice(0, 2).join(', ') || d.category}`)
        .join('\n');

      return {
        message: `### 🗺️ Top Places, Districts & Attractions in ${matchedState.name}

${matchedState.name} offers diverse travel destinations spanning historic heritage, vibrant cities, sacred pilgrimages, and natural landscapes:

#### 🏙️ Key Cities & Districts in ${matchedState.name}:
${cityHighlights || `- **${matchedState.capital}**: State capital and primary administrative, educational, and cultural hub.`}

#### 🏛️ Prominent Tourist Landmarks:
${destHighlights || `- Discover renowned historic forts, pilgrimage shrines, and nature reserves across ${matchedState.name}.`}

💡 **Explore Further**: View detailed verified itineraries and landmark profiles on our [${matchedState.name} State Profile](/states/${matchedState.slug}).`,
        sources,
        provider: 'RashtraLink Tourism & District Specialist',
        isMock: true,
      };
    }

    // C. Economy, Industries & Agriculture
    if (
      query.includes('economy') ||
      query.includes('industry') ||
      query.includes('industries') ||
      query.includes('business') ||
      query.includes('gdp') ||
      query.includes('agriculture') ||
      query.includes('farming') ||
      query.includes('crop')
    ) {
      return {
        message: `### 💼 Economy, Agriculture & Industries of ${matchedState.name}
${matchedState.economy?.summary || `${matchedState.name} maintains a robust economic foundation driven by strategic geographical location, fertile agricultural plains, and modern industrial corridors.`}

#### Key Economic Sectors & Major Industries:
${(matchedState.economy?.majorIndustries || ['Agriculture', 'Manufacturing', 'Services']).map((ind) => `- 🏭 **${ind}**`).join('\n')}

#### Agricultural Base:
${matchedState.name} plays a vital role in national food security, cultivating staple crops and contributing significantly to national agricultural output.`,
        sources,
        provider: 'RashtraLink Economic Specialist',
        isMock: true,
      };
    }

    // D. Capital, State Symbols, Literacy, Quick Facts
    if (
      query.includes('capital') ||
      query.includes('literacy') ||
      query.includes('population') ||
      query.includes('official language') ||
      query.includes('formed') ||
      query.includes('formation') ||
      query.includes('symbol')
    ) {
      return {
        message: `### 🏛️ Quick Facts & Administrative Profile: ${matchedState.name}
- **Capital**: **${matchedState.capital}**
- **Administrative Status**: ${matchedState.type === 'union_territory' ? 'Union Territory of India' : 'State of India'}
- **Geographical Region**: ${matchedState.region} India
- **Literacy Rate**: **${matchedState.literacyRate}%** (National Average: ~74.04%)
- **Total Geographical Area**: ${(matchedState.areaKm2 || 0).toLocaleString('en-IN')} km²
- **Population**: ${(matchedState.population || 0).toLocaleString('en-IN')}
- **Official Languages**: ${(matchedState.officialLanguages || []).join(', ')}
${matchedState.formationDate ? `- **Formation Date**: ${matchedState.formationDate}` : ''}`,
        sources,
        provider: 'RashtraLink Quick Facts Specialist',
        isMock: true,
      };
    }

    // E. Food & Cuisine
    if (query.includes('food') || query.includes('dish') || query.includes('cuisine') || query.includes('eat') || query.includes('sweet')) {
      return {
        message: `### 🍛 Traditional Cuisine & Food Culture of ${matchedState.name}
${matchedState.foodSummary?.summary || `${matchedState.name} boasts a rich gastronomic heritage deeply rooted in its local agricultural produce and spice traditions.`}

#### Signature Dishes & Delicacies:
${(matchedState.foodSummary?.signatureDishes || ['Traditional regional thali', 'Signature sweets']).map((d) => `- 🍲 **${d}**`).join('\n')}

💡 **Culinary Insight**: Traditional cooking in ${matchedState.name} emphasizes authentic regional spices, slow cooking techniques, and distinctive flavors reflecting its geographical terroir.`,
        sources,
        provider: 'RashtraLink Culinary Specialist',
        isMock: true,
      };
    }

    // F. History & Timeline
    if (query.includes('history') || query.includes('historical') || query.includes('dynasty') || query.includes('ruled') || query.includes('fort')) {
      const timelinePoints = (matchedState.history?.timeline || [])
        .map((t) => `- **${t.era} (${t.century || 'Era'})**: ${t.event}`)
        .join('\n');

      return {
        message: `### 📜 Historical Heritage of ${matchedState.name}
${matchedState.history?.summary || matchedState.overview}

#### Key Historical Eras & Chronology:
${timelinePoints || '- Ancient settlements and medieval kingdoms contributed to regional architecture and culture.'}

#### Notable Archaeological Sites & Fortresses:
${(matchedState.history?.keySites || ['Historic temples and monuments']).map((k) => `- 🏛️ **${k}**`).join('\n')}`,
        sources,
        provider: 'RashtraLink History Specialist',
        isMock: true,
      };
    }

    // G. Culture & Performing Arts
    if (query.includes('dance') || query.includes('culture') || query.includes('art') || query.includes('music') || query.includes('dress') || query.includes('costume')) {
      return {
        message: `### 💃 Cultural Heritage of ${matchedState.name}
- **Dance & Performing Arts**: ${(matchedState.culture?.danceForms || ['Classical and folk traditions']).join(', ')}
- **Traditional Attire**: ${matchedState.culture?.traditionalClothing || 'Regional ethnic handloom textiles'}
- **Handicrafts & GI Crafts**: ${(matchedState.culture?.artsAndCrafts || ['Local folk crafts']).join(', ')}
- **Music & Melodies**: ${(matchedState.culture?.musicForms || ['Classical and folk songs']).join(', ')}
- **Living Customs**: ${matchedState.culture?.customs || 'Festive gatherings and social solidarity.'}`,
        sources,
        provider: 'RashtraLink Culture Specialist',
        isMock: true,
      };
    }

    // H. Physical Geography
    if (query.includes('geography') || query.includes('river') || query.includes('mountain') || query.includes('climate') || query.includes('forest') || query.includes('area')) {
      return {
        message: `### 🌄 Physical Geography of ${matchedState.name}
- **Total Area**: ${(matchedState.areaKm2 || 0).toLocaleString('en-IN')} km²
- **Terrain & Relief**: ${matchedState.geography?.terrain || 'Varied geographical terrain.'}
- **Major River Basins**: ${(matchedState.geography?.majorRivers || ['Various seasonal rivers']).join(', ')}
- **Mountain Ranges & Hills**: ${(matchedState.geography?.mountainRanges || ['Plateaus and hill ridges']).join(', ')}
- **Climate**: ${matchedState.geography?.climate || 'Subtropical to tropical monsoon variation.'}
- **Recorded Forest Cover**: ${matchedState.geography?.forestCoverKm2 ? `${matchedState.geography.forestCoverKm2.toLocaleString('en-IN')} km²` : 'Protected forest zones.'}`,
        sources,
        provider: 'RashtraLink Geography Specialist',
        isMock: true,
      };
    }

    // I. Comprehensive State Overview (when user explicitly asks about the state in general)
    return {
      message: `### 🇮🇳 ${matchedState.name} (${matchedState.type === 'union_territory' ? 'Union Territory' : 'State'})
- **Capital**: **${matchedState.capital}**
- **Region**: ${matchedState.region} India
- **Literacy Rate**: **${matchedState.literacyRate}%**
- **Total Area**: ${(matchedState.areaKm2 || 0).toLocaleString('en-IN')} km²
- **Population**: ${(matchedState.population || 0).toLocaleString('en-IN')} (Census records)
- **Official Languages**: ${(matchedState.officialLanguages || []).join(', ')}

#### Overview:
${matchedState.overview}

#### Key Economic Sectors:
${(matchedState.economy?.majorIndustries || ['Agriculture', 'Manufacturing']).join(', ')}.

#### Signature Delicacies:
${(matchedState.foodSummary?.signatureDishes || ['Regional delicacies']).slice(0, 4).join(', ')}.`,
      sources,
      provider: 'RashtraLink State Specialist',
      isMock: true,
    };
  }

  // ================= 9. TRAVEL ITINERARY INQUIRIES =================
  if (query.includes('itinerary') || query.includes('trip') || query.includes('plan') || query.includes('days') || query.includes('tour')) {
    sources.push({ title: 'Interactive India Trip Planner', url: '/trip-planner' });
    sources.push({ title: 'National Destinations Catalog', url: '/destinations' });

    return {
      message: `### 🧭 Suggested Travel Itinerary for Exploring India

Whether you are planning a 3-day weekend exploration or an extensive cultural journey:

#### Day 1: Heritage & Historic Foundations
- Morning: Explore the primary fort or UNESCO heritage monument during golden morning light.
- Afternoon: Visit the state archaeological museum and walk through historic old quarter bazaars.
- Evening: Witness sunset by the primary riverfront, lake, or monument gardens; savor regional street food.

#### Day 2: Nature, Sacred Shrines & Local Crafts
- Morning: Visit local botanical gardens, national parks, or sacred temple complexes.
- Afternoon: Explore authentic handloom and GI-tagged handicraft weaver cooperative centers.
- Evening: Attend a traditional cultural dance-drama or music performance (e.g. Kathakali, Kuchipudi, or Rajasthani folk).

#### Day 3: Gastronomy & Modern Vibrance
- Morning: Enjoy a traditional regional breakfast (e.g. Appam, Poha, Pesarattu, or Parathas).
- Afternoon: Discover contemporary arts centers, scientific institutions, and premier local markets.
- Evening: Relish a ceremonial traditional thali celebrating the culinary diversity of the state.

💡 **Recommendation**: Use our dedicated [Trip Planner](/trip-planner) for personalized day-by-day itineraries tailored to your budget and travel style!`,
      sources,
      provider: 'RashtraLink Itinerary Engine',
      isMock: true,
    };
  }

  // ================= 10. GENERAL / RANDOM INQUIRY INTELLIGENT SYNTHESIS =================
  const relevantDestinations = destinationsData.filter(d => 
    query.split(/\s+/).some(word => word.length > 3 && d.description.toLowerCase().includes(word))
  ).slice(0, 2);

  const relevantStates = statesData.filter(s => 
    query.split(/\s+/).some(word => word.length > 3 && s.overview.toLowerCase().includes(word))
  ).slice(0, 2);

  relevantStates.forEach(s => sources.push({ title: `${s.name} Profile`, url: `/states/${s.slug}` }));
  relevantDestinations.forEach(d => sources.push({ title: `${d.name} Landmark`, url: `/destinations/${d.slug}` }));

  if (sources.length === 0) {
    sources.push({ title: 'National Portal of India & Compendium', url: '/india' });
    sources.push({ title: 'All 36 States & Union Territories', url: '/states' });
  }

  return {
    message: `### 🇮🇳 RashtraLink Guide Knowledge Synthesis

Regarding your inquiry: **"${queryText}"**

India represents an extraordinary civilization uniting **28 States** and **8 Union Territories**, encompassing:
- **Ancient Civilizations & Architecture**: From Indus Valley excavations, Ashokan rock edicts, and Khajuraho temples to Vijayanagara stone chariots and Mughal marble masterpieces.
- **Ecological Diversity**: Spanning the glaciated Karakoram and Himalayas, the fertile Indo-Gangetic plains, the arid Thar Desert, the ancient Western Ghats rainforests, and tropical island coral reefs.
- **Linguistic & Cultural Tapestry**: 22 Eighth Schedule languages, 8 classical dance forms, thousands of regional festivals (Diwali, Holi, Pongal, Onam, Hornbill), and world-renowned cuisines.

#### Recommended Next Steps:
1. Ask specific questions about any city, district, or landmark (e.g., *"Details of Panchkula in Haryana"*, *"Tell me about Varanasi Ghats"*).
2. Explore dedicated state archives by searching for any state (e.g., *Rajasthan, Kerala, Assam, Punjab*).
3. Compare territories side-by-side on our [Interactive Compare Dashboard](/compare).
4. Test your knowledge in the [Learning Hub](/quizzes) with state quizzes and flashcards.`,
    sources,
    provider: 'RashtraLink Comprehensive Synthesis',
    isMock: true,
  };
};
