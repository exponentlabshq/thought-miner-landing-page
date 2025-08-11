// Fetch JSON and render sections (no server needed)
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    // Hero
    const hero = document.getElementById('hero');
    hero.innerHTML = `
      <h1 class="hero__title">${data.hero.title}</h1>
      <p class="hero__subtitle">${data.hero.subtitle}</p>
      <a href="${data.hero.cta.url}" class="hero__cta">${data.hero.cta.text}</a>
    `;
    hero.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('${data.hero.image}')`;

    // Pitch
    const pitchContent = document.getElementById('pitch-content');
    const sections = [
      { title: 'Big Idea', text: data.pitch.bigIdea },
      { title: 'Narrative', text: data.pitch.narrative },
      { title: 'Market Forces', text: data.pitch.marketForces },
      { title: 'Opportunity Space', text: data.pitch.opportunitySpace },
      { title: 'Interest', text: data.pitch.interest },
      { title: 'Prize', text: data.pitch.prize },
      { title: 'Time', text: data.pitch.time },
      { title: 'Morality', text: data.pitch.morality },
      { title: 'Exeunt', text: data.pitch.exeunt }
    ];
    sections.forEach(section => {
      pitchContent.innerHTML += `
        <div class="pitch__section">
          <h3 class="pitch__section-title">${section.title}</h3>
          <p class="pitch__section-text">${section.text}</p>
        </div>
      `;
    });

    // Comparison Table
    const table = document.getElementById('comparison-table');
    let tableHTML = '<thead><tr>';
    data.comparison.headers.forEach(header => {
      tableHTML += `<th>${header}</th>`;
    });
    tableHTML += '</tr></thead><tbody>';
    data.comparison.rows.forEach(row => {
      tableHTML += '<tr>';
      row.forEach(cell => {
        tableHTML += `<td>${cell}</td>`;
      });
      tableHTML += '</tr>';
    });
    tableHTML += '</tbody>';
    table.innerHTML = tableHTML;

    // Bio
    document.getElementById('bio-text').textContent = data.bio;

    // Contact
    document.getElementById('contact-title').textContent = data.contact.title;
    document.getElementById('contact-desc').textContent = data.contact.description;
  })
  .catch(error => console.error('Error loading JSON:', error));

// Mock form submit (alert for demo)
document.querySelector('.contact__form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Form submitted! (Mock action)');
});