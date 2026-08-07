// Stores the initial unmodified dataset
let allPrograms = [];

const programsContainer = document.getElementById('programsContainer');
const searchInput = document.getElementById('searchInput');

// Load data when DOM content is fully loaded
document.addEventListener('DOMContentLoaded', fetchPrograms);

/**
 * Fetch program listings from programs.json
 */
async function fetchPrograms() {
  try {
    const response = await fetch('programs.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    allPrograms = await response.json();
    renderPrograms(allPrograms);
  } catch (error) {
    console.error('Error fetching programs:', error);
    programsContainer.innerHTML = `
      <div class="col-span-full text-center py-10 text-red-500">
        Failed to load internship listings. Please try refreshing the page.
      </div>
    `;
  }
}

/**
 * Render list items into cards inside the container
 */
function renderPrograms(programs) {
  // Clear previous output
  programsContainer.innerHTML = '';

  if (programs.length === 0) {
    programsContainer.innerHTML = `
      <div class="col-span-full text-center py-10 text-gray-500">
        No openings found matching your criteria.
      </div>
    `;
    return;
  }

  programs.forEach(program => {
    // Generate skill badge HTML tags
    const badgesHtml = program.skills
      .map(skill => `<span class="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mr-1 mb-2">${skill}</span>`)
      .join('');

    // Generate full card element
    const card = document.createElement('div');
    card.className = "bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between";
    card.innerHTML = `
      <div>
        <div class="flex justify-between items-start mb-3">
          <h3 class="text-xl font-bold text-gray-900">${program.domain}</h3>
          <span class="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded border">${program.duration}</span>
        </div>
        <p class="text-gray-600 text-sm mb-4 line-clamp-3">${program.description}</p>
        <div class="flex flex-wrap mb-4">
          ${badgesHtml}
        </div>
      </div>
      <a href="${program.applyUrl}" class="block text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200">
        Apply Now
      </a>
    `;

    programsContainer.appendChild(card);
  });
}

/**
 * Real-time event handler filtering programs by domain and skills
 */
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();

  // Always filter relative to original dataset
  const filteredPrograms = allPrograms.filter(program => {
    const matchesDomain = program.domain.toLowerCase().includes(query);
    const matchesSkills = program.skills.some(skill => skill.toLowerCase().includes(query));
    
    return matchesDomain || matchesSkills;
  });

  renderPrograms(filteredPrograms);
});