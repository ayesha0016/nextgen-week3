import React, { useState, useEffect } from 'react';

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Step 6: Fetch JSON data on component mount
  useEffect(() => {
    fetch('programs.json')
      .then((res) => res.json())
      .then((data) => {
        setPrograms(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading programs:', err);
        setLoading(false);
      });
  }, []);

  // Real-time filtering derived state
  const filteredPrograms = programs.filter((program) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesDomain = program.domain.toLowerCase().includes(query);
    const matchesSkills = program.skills.some((skill) =>
      skill.toLowerCase().includes(query)
    );
    return matchesDomain || matchesSkills;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-sans">
      <div class="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Current Openings</h2>
        <p className="text-gray-600">Explore our available internship domains.</p>
      </div>

      {/* Search Input */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Search by domain or skill..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Dynamic List */}
      {loading ? (
        <p className="text-center py-10">Loading programs...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.length > 0 ? (
            filteredPrograms.map((program) => (
              <div key={program.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{program.domain}</h3>
                    <span className="bg-gray-100 text-xs font-medium px-2 py-1 rounded">{program.duration}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                  <div className="flex flex-wrap mb-4">
                    {program.skills.map((skill, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mr-1 mb-2">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <a href={program.applyUrl} className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg">
                  Apply Now
                </a>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center py-10 text-gray-500">No matching programs found.</p>
          )}
        </div>
      )}
    </div>
  );
}