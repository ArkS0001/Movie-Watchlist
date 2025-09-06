import React, { useEffect, useMemo, useState } from "react";

// Amitabh Bachchan Film List - Single-file React app (TailwindCSS assumed)
// Features:
// - Grid of movie cards with poster, title, year
// - Mark as Seen / To Watch Next
// - Search, filter (Seen / Unseen), sort
// - Persist user state in localStorage
// - Ability to import a JSON file (array of {id,title,year,posterUrl}) to replace sample data

export default function AmitabhFilmListApp() {
  const SAMPLE_MOVIES = [
    { id: 1, title: "Saat Hindustani", year: 1969, poster: null },
    { id: 2, title: "Bhuvan Shome (narrator)", year: 1969, poster: null },
    { id: 3, title: "Anand", year: 1971, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c9/Anand_film.jpg/250px-Anand_film.jpg" },
    { id: 4, title: "Parwana", year: 1971, poster: null },
    { id: 5, title: "Pyar Ki Kahani", year: 1971, poster: null },
    { id: 6, title: "Reshma Aur Shera (supporting)", year: 1971, poster: null },
    { id: 7, title: "Bombay to Goa", year: 1972, poster: null },
    { id: 8, title: "Bansi Birju", year: 1972, poster: null },
    { id: 9, title: "Ek Nazar", year: 1972, poster: null },
    { id: 10, title: "Raaste Kaa Patthar", year: 1972, poster: null },
    { id: 11, title: "Zanjeer", year: 1973, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Zanjeer_1973.jpg/250px-Zanjeer_1973.jpg" },
    { id: 12, title: "Abhimaan", year: 1973, poster: null },
    { id: 13, title: "Saudagar", year: 1973, poster: null },
    { id: 14, title: "Bandhe Haath", year: 1973, poster: null },
    { id: 15, title: "Namak Haraam", year: 1973, poster: null },
    { id: 16, title: "Kunwara Baap (cameo)", year: 1973, poster: null },
    { id: 17, title: "Benaam", year: 1974, poster: null },
    { id: 18, title: "Kasauti", year: 1974, poster: null },
    { id: 19, title: "Roti Kapada Aur Makaan (special appearance)", year: 1974, poster: null },
    { id: 20, title: "Majboor", year: 1974, poster: null },
    { id: 21, title: "Deewaar", year: 1975, poster: "https://upload.wikimedia.org/wikipedia/en/c/c7/Deewaar_poster.jpg" },
    { id: 22, title: "Sholay", year: 1975, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Sholay-poster.jpg/250px-Sholay-poster.jpg" },
    { id: 23, title: "Chupke Chupke", year: 1975, poster: null },
    { id: 24, title: "Mili", year: 1975, poster: null },
    { id: 25, title: "Faraar", year: 1975, poster: null },
    { id: 26, title: "Kabhi Kabhie", year: 1976, poster: null },
    { id: 27, title: "Hera Pheri", year: 1976, poster: null },
    { id: 28, title: "Adalat", year: 1976, poster: null },
    { id: 29, title: "Do Anjaane", year: 1976, poster: null },
    { id: 30, title: "Amar Akbar Anthony", year: 1977, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/0/09/Amar_Akbar_Anthony_1977_film_poster.jpg/250px-Amar_Akbar_Anthony_1977_film_poster.jpg" },
    { id: 31, title: "Parvarish", year: 1977, poster: null },
    { id: 32, title: "Khoon Pasina", year: 1977, poster: null },
    { id: 33, title: "Alaap", year: 1977, poster: null },
    { id: 34, title: "Don", year: 1978, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/Don_1978_poster.jpg/250px-Don_1978_poster.jpg" },
    { id: 35, title: "Trishul", year: 1978, poster: null },
    { id: 36, title: "Kasme Vaade", year: 1978, poster: null },
    { id: 37, title: "Ganga Ki Saugandh", year: 1978, poster: null },
    { id: 38, title: "Muqaddar Ka Sikandar", year: 1978, poster: null },
    { id: 39, title: "Mr. Natwarlal", year: 1979, poster: null },
    { id: 40, title: "Suhaag", year: 1979, poster: null },
    { id: 41, title: "Kaala Patthar", year: 1979, poster: null },
    { id: 42, title: "Jurmana", year: 1979, poster: null },
    { id: 43, title: "Shaan", year: 1980, poster: null },
    { id: 44, title: "Dostana", year: 1980, poster: null },
    { id: 45, title: "Ram Balram", year: 1980, poster: null },
    { id: 46, title: "Naseeb", year: 1981, poster: null },
    { id: 47, title: "Laawaris", year: 1981, poster: null },
    { id: 48, title: "Kaalia", year: 1981, poster: null },
    { id: 49, title: "Silsila", year: 1981, poster: null },
    { id: 50, title: "Satte Pe Satta", year: 1982, poster: null },
    { id: 51, title: "Namak Halaal", year: 1982, poster: null },
    { id: 52, title: "Desh Premee", year: 1982, poster: null },
    { id: 53, title: "Shakti", year: 1982, poster: null },
    { id: 54, title: "Coolie", year: 1983, poster: null },
    { id: 55, title: "Andha Kanoon (special appearance)", year: 1983, poster: null },
    { id: 56, title: "Inquilaab", year: 1984, poster: null },
    { id: 57, title: "Sharaabi", year: 1984, poster: null },
    { id: 58, title: "Mard", year: 1985, poster: null },
    { id: 59, title: "Aakhree Raasta", year: 1986, poster: null },
    { id: 60, title: "Shahenshah", year: 1987, poster: null },
    { id: 61, title: "Soorma Bhopali (himself)", year: 1988, poster: null },
    { id: 62, title: "Toofan", year: 1989, poster: null },
    { id: 63, title: "Jaadugar", year: 1989, poster: null },
    { id: 64, title: "Main Azaad Hoon", year: 1989, poster: null },
    { id: 65, title: "Batwara (narrator)", year: 1989, poster: null },
    { id: 66, title: "Agneepath", year: 1990, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/2/22/Agneepath.jpg/250px-Agneepath.jpg" },
    { id: 67, title: "Aaj Ka Arjun", year: 1990, poster: null },
    { id: 68, title: "Kroadh (himself)", year: 1990, poster: null },
    { id: 69, title: "Hum", year: 1991, poster: null },
    { id: 70, title: "Ajooba", year: 1991, poster: null },
    { id: 71, title: "Indrajeet", year: 1991, poster: null },
    { id: 72, title: "Akayla", year: 1991, poster: null },
    { id: 73, title: "Khuda Gawah", year: 1992, poster: null },
    { id: 74, title: "Zulm Ki Hukumat (narrator)", year: 1992, poster: null },
    { id: 75, title: "Professor Ki Padosan (himself)", year: 1993, poster: null },
    { id: 76, title: "Insaniyat", year: 1994, poster: null },
    { id: 77, title: "Akka (himself)", year: 1994, poster: null },
    { id: 78, title: "Ghatak (special appearance)", year: 1996, poster: null },
    { id: 79, title: "Tere Mere Sapne (narrator)", year: 1996, poster: null },
    { id: 80, title: "Mrityudata", year: 1997, poster: null },
    { id: 81, title: "Major Saab", year: 1998, poster: null },
    { id: 82, title: "Bade Miyan Chote Miyan", year: 1998, poster: null },
    { id: 83, title: "Hero Hindustani (narrator)", year: 1998, poster: null },
    { id: 84, title: "Lal Baadshah", year: 1999, poster: null },
    { id: 85, title: "Sooryavansham", year: 1999, poster: null },
    { id: 86, title: "Hindustan Ki Kasam (special/narration varies)", year: 1999, poster: null },
    { id: 87, title: "Mohabbatein", year: 2000, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/94/Mohabbatein.jpg/250px-Mohabbatein.jpg" },
    { id: 88, title: "Ek Rishtaa: The Bond of Love", year: 2001, poster: null },
    { id: 89, title: "Aks", year: 2001, poster: null },
    { id: 90, title: "Kaante", year: 2002, poster: null },
    { id: 91, title: "Aankhen", year: 2002, poster: null },
    { id: 92, title: "Baghban", year: 2003, poster: null },
    { id: 93, title: "Khakee (shot 2003, released 2004)", year: 2003, poster: null },
    { id: 94, title: "Khakee", year: 2004, poster: null },
    { id: 95, title: "Dev", year: 2004, poster: null },
    { id: 96, title: "Aetbaar", year: 2004, poster: null },
    { id: 97, title: "Lakshya (special)", year: 2004, poster: null },
    { id: 98, title: "Black", year: 2005, poster: null },
    { id: 99, title: "Bunty Aur Babli", year: 2005, poster: null },
    { id: 100, title: "Sarkar", year: 2005, poster: null },
    { id: 101, title: "Waqt", year: 2005, poster: null },
    { id: 102, title: "Paheli (cameo)", year: 2005, poster: null },
    { id: 103, title: "Kabhi Alvida Naa Kehna", year: 2006, poster: null },
    { id: 104, title: "Baabul", year: 2006, poster: null },
    { id: 105, title: "Eklavya (shot 2006, rel. 2007)", year: 2006, poster: null },
    { id: 106, title: "Eklavya: The Royal Guard", year: 2007, poster: null },
    { id: 107, title: "Cheeni Kum", year: 2007, poster: null },
    { id: 108, title: "Jhoom Barabar Jhoom (special)", year: 2007, poster: null },
    { id: 109, title: "Bhoothnath", year: 2008, poster: null },
    { id: 110, title: "Sarkar Raj", year: 2008, poster: null },
    { id: 111, title: "Paa", year: 2009, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/17/Paaposter.jpg/250px-Paaposter.jpg" },
    { id: 112, title: "Rann (shot 2009, rel. 2010)", year: 2009, poster: null },
    { id: 113, title: "Rann", year: 2010, poster: null },
    { id: 114, title: "Teen Patti", year: 2010, poster: null },
    { id: 115, title: "Bbuddah Hoga Terra Baap", year: 2011, poster: null },
    { id: 116, title: "Aarakshan", year: 2011, poster: null },
    { id: 117, title: "Department", year: 2012, poster: null },
    { id: 118, title: "English Vinglish (cameo)", year: 2012, poster: null },
    { id: 119, title: "Satyagraha", year: 2013, poster: null },
    { id: 120, title: "The Great Gatsby (cameo as Meyer Wolfsheim)", year: 2013, poster: null },
    { id: 121, title: "Bhoothnath Returns", year: 2014, poster: null },
    { id: 122, title: "Piku", year: 2015, poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/98/Piku.jpg/250px-Piku.jpg" },
    { id: 123, title: "Wazir (shot 2015, rel. 2016)", year: 2015, poster: null },
    { id: 124, title: "Te3n", year: 2016, poster: null },
    { id: 125, title: "Pink", year: 2016, poster: null },
    { id: 126, title: "Wazir", year: 2016, poster: null },
    { id: 127, title: "Sarkar 3", year: 2017, poster: null },
    { id: 128, title: "102 Not Out", year: 2018, poster: null },
    { id: 129, title: "Thugs of Hindostan", year: 2018, poster: null },
    { id: 130, title: "Pad Man (narrator)", year: 2018, poster: null },
    { id: 131, title: "Helicopter Eela (cameo)", year: 2018, poster: null },
    { id: 132, title: "Badla", year: 2019, poster: null },
    { id: 133, title: "Sye Raa Narasimha Reddy (Telugu, self-dub Hindi)", year: 2019, poster: null },
    { id: 134, title: "Manikarnika (narrator)", year: 2019, poster: null },
    { id: 135, title: "Gulabo Sitabo", year: 2020, poster: null },
    { id: 136, title: "AB Aani CD (Marathi cameo)", year: 2020, poster: null },
    { id: 137, title: "Ghoomketu (cameo)", year: 2020, poster: null },
    { id: 138, title: "Chehre", year: 2021, poster: null },
    { id: 139, title: "Jhund", year: 2022, poster: null },
    { id: 140, title: "Runway 34", year: 2022, poster: null },
    { id: 141, title: "Brahmāstra Part One: Shiva", year: 2022, poster: null },
    { id: 142, title: "Goodbye", year: 2022, poster: null },
    { id: 143, title: "Uunchai", year: 2022, poster: null },
    { id: 144, title: "Radhe Shyam (Hindi narrator)", year: 2022, poster: null },
    { id: 145, title: "Fakt Mahilao Maate (Gujarati special)", year: 2022, poster: null },
    { id: 146, title: "Chup (cameo)", year: 2022, poster: null },
    { id: 147, title: "Ghoomer (cameo)", year: 2023, poster: null },
    { id: 148, title: "Ganapath", year: 2023, poster: null },
    { id: 149, title: "Kalki 2898 AD", year: 2024, poster: null },
    { id: 150, title: "The Umesh Chronicles", year: 2024, poster: null },
    { id: 151, title: "Butterfly (Kannada playback)", year: 2024, poster: null },
    { id: 152, title: "Vettaiyan (Tamil; filming/2025 slate)", year: 2025, poster: null }
  ];

  const STORAGE_KEY = "amitabh_films_user_state_v1";

  const [movies, setMovies] = useState(() => {
    // start with sample movies; user can import a full list later
    return SAMPLE_MOVIES;
  });

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all / seen / unseen
  const [sortBy, setSortBy] = useState("year_desc");
  const [userState, setUserState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { seen: {}, next: null };
    } catch (e) {
      return { seen: {}, next: null };
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
  }, [userState]);

  const toggleSeen = (id) => {
    setUserState((s) => {
      const newSeen = { ...s.seen };
      if (newSeen[id]) delete newSeen[id];
      else newSeen[id] = true;
      // if we toggled off the 'next' pointer, clear it
      const newNext = s.next === id ? null : s.next;
      return { ...s, seen: newSeen, next: newNext };
    });
  };

  const markNext = (id) => {
    setUserState((s) => ({ ...s, next: s.next === id ? null : id }));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = movies.filter((m) => (q ? (m.title + " " + (m.year || '')).toLowerCase().includes(q) : true));
    if (filter === "seen") arr = arr.filter((m) => userState.seen[m.id]);
    if (filter === "unseen") arr = arr.filter((m) => !userState.seen[m.id]);
    if (sortBy === "year_asc") arr.sort((a, b) => (a.year || 0) - (b.year || 0));
    if (sortBy === "year_desc") arr.sort((a, b) => (b.year || 0) - (a.year || 0));
    if (sortBy === "title") arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  }, [movies, query, filter, sortBy, userState]);

  // Import JSON file (array of objects) to replace movie list
  const onImportJson = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const arr = JSON.parse(e.target.result);
        // basic validation
        if (!Array.isArray(arr)) throw new Error("JSON must be an array of movies");
        // map and ensure ids
        const mapped = arr.map((m, idx) => ({ id: m.id ?? idx + 1, title: m.title || "Untitled", year: m.year || null, poster: m.poster || null }));
        setMovies(mapped);
      } catch (err) {
        alert("Failed to import JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  const clearState = () => {
    if (!confirm("Clear your local 'seen' and 'next' state?")) return;
    setUserState({ seen: {}, next: null });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-extrabold">Amitabh Bachchan — My Movie List</h1>
        <p className="text-sm text-gray-600 mt-1">From debut to present. Mark what you&apos;ve seen, and pick what to watch next.</p>
      </header>

      <main className="max-w-6xl mx-auto">
        <section className="flex flex-col sm:flex-row gap-3 justify-between items-start mb-4">
          <div className="flex gap-2 w-full sm:w-auto">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search title or year..." className="p-2 border rounded w-full sm:w-64" />
            <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="p-2 border rounded">
              <option value="all">All</option>
              <option value="seen">Seen</option>
              <option value="unseen">To-watch</option>
            </select>
            <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} className="p-2 border rounded">
              <option value="year_desc">Year (new → old)</option>
              <option value="year_asc">Year (old → new)</option>
              <option value="title">Title (A→Z)</option>
            </select>
          </div>

          <div className="flex gap-2 items-center">
            <label className="text-sm">Import JSON:</label>
            <input type="file" accept="application/json" onChange={(e)=>onImportJson(e.target.files?.[0])} />
            <button onClick={clearState} className="p-2 bg-red-600 text-white rounded text-sm">Clear My State</button>
          </div>
        </section>

        <section className="mb-4">
          <div className="flex items-center gap-4 text-sm text-gray-700">
            <div>Seen: <strong>{Object.keys(userState.seen).length}</strong></div>
            <div>Next to watch: <strong>{userState.next ? (movies.find(m=>m.id===userState.next)?.title || '—') : '—'}</strong></div>
            <div className="ml-auto text-xs text-gray-500">(state saved in your browser)</div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map(m => (
              <article key={m.id} className={`bg-white rounded shadow p-2 flex flex-col`}>
                <div className="aspect-[2/3] bg-gray-100 rounded overflow-hidden mb-2 flex items-center justify-center">
                  {m.poster ? (
                    // simple image with fallback
                    <img src={m.poster} alt={m.title} className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.src='https://via.placeholder.com/300x450?text=No+Poster'}} />
                  ) : (
                    <div className="text-gray-400 text-center">No poster</div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold truncate">{m.title}</h3>
                  <div className="text-xs text-gray-500">{m.year || '—'}</div>
                </div>

                <div className="mt-2 flex gap-2">
                  <button onClick={()=>toggleSeen(m.id)} className={`flex-1 p-2 rounded text-sm ${userState.seen[m.id] ? 'bg-green-600 text-white' : 'border'}`}>
                    {userState.seen[m.id] ? 'Seen' : 'Mark Seen'}
                  </button>
                  <button onClick={()=>markNext(m.id)} className={`p-2 rounded text-sm ${userState.next === m.id ? 'bg-indigo-600 text-white' : 'border'}`}>
                    {userState.next === m.id ? 'Next ✅' : 'Mark Next'}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="p-6 text-center text-gray-500">No movies match your search/filter.</div>
          )}
        </section>

        <footer className="mt-8 text-sm text-gray-600">
          <p>Notes: This app ships with a small sample list. To display the full filmography, import a JSON array of films (fields: id, title, year, poster). A good source for a complete list is the actor's filmography page on Wikipedia or IMDb.</p>
        </footer>
      </main>
    </div>
  );
}
